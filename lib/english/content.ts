import type { Prisma } from "@/app/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import { starterCategories, starterEntries } from "@/lib/english/seed";
import type { Difficulty, EntryFilter, EntryKind, EntryPage, ExamCategory, VocabEntry } from "@/lib/english/types";

// Read access to English content. Every read falls back to the starter set when
// the database is unavailable or has no entries yet, so the module works on a
// fresh install and without a database.

export const maxPageSize = 100;
const defaultPageSize = 24;

async function readDb<T>(reader: () => Promise<T>, fallback: T): Promise<T> {
  if (!process.env.DATABASE_URL) return fallback;
  try {
    return await reader();
  } catch (error) {
    console.error("English content read failed", error);
    return fallback;
  }
}

const entryInclude = {
  relations: { select: { type: true, text: true } },
  categories: { select: { category: { select: { slug: true } } } },
} satisfies Prisma.EnglishEntryInclude;

type EntryRow = Prisma.EnglishEntryGetPayload<{ include: typeof entryInclude }>;

export function toVocabEntry(row: EntryRow): VocabEntry {
  return {
    id: row.id,
    kind: row.kind as EntryKind,
    headword: row.headword,
    hindi: row.hindi,
    transliteration: row.transliteration,
    definition: row.definition,
    example: row.example,
    exampleHindi: row.exampleHindi,
    literal: row.literal,
    partOfSpeech: row.partOfSpeech,
    difficulty: row.difficulty as Difficulty,
    variants: row.variants,
    synonyms: row.relations.filter((relation) => relation.type === "synonym").map((relation) => relation.text),
    antonyms: row.relations.filter((relation) => relation.type === "antonym").map((relation) => relation.text),
    categories: row.categories.map((link) => link.category.slug),
  };
}

export function clampPage(filter: EntryFilter) {
  const pageSize = Math.min(maxPageSize, Math.max(1, Math.floor(filter.pageSize ?? defaultPageSize)));
  const page = Math.max(1, Math.floor(filter.page ?? 1));
  return { page, pageSize };
}

// Same filter as the database query, applied to the starter set in memory.
export function filterEntries(entries: VocabEntry[], filter: EntryFilter) {
  const q = filter.q?.trim().toLowerCase();
  return entries.filter((entry) => {
    if (filter.kind && entry.kind !== filter.kind) return false;
    if (filter.has === "synonyms" && entry.synonyms.length === 0) return false;
    if (filter.has === "antonyms" && entry.antonyms.length === 0) return false;
    if (filter.difficulty && entry.difficulty !== filter.difficulty) return false;
    if (filter.category && !entry.categories.includes(filter.category)) return false;
    if (q) {
      const haystack = [entry.headword, entry.hindi, entry.definition, ...entry.synonyms, ...entry.antonyms].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function pageOf(entries: VocabEntry[], filter: EntryFilter, fromStarterSet: boolean): EntryPage {
  const { page, pageSize } = clampPage(filter);
  const sorted = [...entries].sort((a, b) => a.headword.localeCompare(b.headword));
  return {
    entries: sorted.slice((page - 1) * pageSize, page * pageSize),
    total: sorted.length,
    page,
    pageSize,
    pageCount: Math.max(1, Math.ceil(sorted.length / pageSize)),
    fromStarterSet,
  };
}

function whereFor(filter: EntryFilter): Prisma.EnglishEntryWhereInput {
  const q = filter.q?.trim();
  const and: Prisma.EnglishEntryWhereInput[] = [{ published: true }];
  if (filter.kind) and.push({ kind: filter.kind });
  if (filter.has) and.push({ relations: { some: { type: filter.has === "synonyms" ? "synonym" : "antonym" } } });
  if (filter.difficulty) and.push({ difficulty: filter.difficulty });
  if (filter.category) and.push({ categories: { some: { category: { slug: filter.category } } } });
  if (q) {
    and.push({
      OR: [
        { headword: { contains: q, mode: "insensitive" } },
        { hindi: { contains: q, mode: "insensitive" } },
        { definition: { contains: q, mode: "insensitive" } },
        { relations: { some: { text: { contains: q, mode: "insensitive" } } } },
      ],
    });
  }
  return { AND: and };
}

// Whether the database holds any published entries. When it does not, pages
// show the starter set.
async function databaseHasEntries() {
  return readDb(async () => (await getPrisma().englishEntry.count({ where: { published: true } })) > 0, false);
}

export async function getEntryPage(filter: EntryFilter): Promise<EntryPage> {
  const fallback = () => pageOf(filterEntries(starterEntries(), filter), filter, true);
  if (!(await databaseHasEntries())) return fallback();

  return readDb(async () => {
    const prisma = getPrisma();
    const { page, pageSize } = clampPage(filter);
    const where = whereFor(filter);
    const [rows, total] = await Promise.all([
      prisma.englishEntry.findMany({
        where,
        include: entryInclude,
        orderBy: { headword: "asc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.englishEntry.count({ where }),
    ]);
    return {
      entries: rows.map(toVocabEntry),
      total,
      page,
      pageSize,
      pageCount: Math.max(1, Math.ceil(total / pageSize)),
      fromStarterSet: false,
    };
  }, fallback());
}

// Every matching entry (capped), for generating practice questions.
export async function getEntryPool(filter: Omit<EntryFilter, "page" | "pageSize"> = {}, limit = 2000) {
  const fallback = () => filterEntries(starterEntries(), filter).slice(0, limit);
  if (!(await databaseHasEntries())) return { entries: fallback(), fromStarterSet: true };

  return readDb(
    async () => ({
      entries: (await getPrisma().englishEntry.findMany({ where: whereFor(filter), include: entryInclude, take: limit, orderBy: { id: "asc" } })).map(
        toVocabEntry,
      ),
      fromStarterSet: false,
    }),
    { entries: fallback(), fromStarterSet: true },
  );
}

export async function getEntriesByIds(ids: string[]) {
  const unique = [...new Set(ids)].slice(0, 200);
  if (unique.length === 0) return [];
  const fromStarter = () => {
    const byId = new Map(starterEntries().map((entry) => [entry.id, entry]));
    return unique.flatMap((id) => byId.get(id) ?? []);
  };
  if (!(await databaseHasEntries())) return fromStarter();
  return readDb(async () => {
    const rows = await getPrisma().englishEntry.findMany({ where: { id: { in: unique }, published: true }, include: entryInclude });
    return rows.map(toVocabEntry);
  }, fromStarter());
}

export async function getEntryById(id: string) {
  return (await getEntriesByIds([id]))[0] ?? null;
}

// Finds the stored entry for a word, so lookups can show its Hindi meaning.
export async function findEntryByHeadword(headword: string) {
  const word = headword.trim().toLowerCase();
  const fromStarter = () => starterEntries().find((entry) => entry.headword.toLowerCase() === word) ?? null;
  if (!(await databaseHasEntries())) return fromStarter();
  return readDb(async () => {
    const row = await getPrisma().englishEntry.findFirst({
      where: { headword: { equals: headword.trim(), mode: "insensitive" }, published: true },
      include: entryInclude,
      orderBy: { kind: "desc" }, // "word" before "spelling" and "one_word"
    });
    return row ? toVocabEntry(row) : null;
  }, fromStarter());
}

export async function getCategories(): Promise<ExamCategory[]> {
  return readDb(async () => {
    const rows = await getPrisma().englishExamCategory.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
    return rows.length ? rows.map(({ id, slug, name }) => ({ id, slug, name })) : starterCategories;
  }, starterCategories);
}

export type KindCounts = Record<EntryKind | "synonyms" | "antonyms" | "total", number>;

export async function getKindCounts(): Promise<KindCounts> {
  const fromEntries = (entries: VocabEntry[]): KindCounts => ({
    word: entries.filter((entry) => entry.kind === "word").length,
    idiom: entries.filter((entry) => entry.kind === "idiom").length,
    one_word: entries.filter((entry) => entry.kind === "one_word").length,
    spelling: entries.filter((entry) => entry.kind === "spelling").length,
    synonyms: entries.filter((entry) => entry.synonyms.length > 0).length,
    antonyms: entries.filter((entry) => entry.antonyms.length > 0).length,
    total: entries.length,
  });
  if (!(await databaseHasEntries())) return fromEntries(starterEntries());

  return readDb(async () => {
    const prisma = getPrisma();
    const [groups, synonyms, antonyms] = await Promise.all([
      prisma.englishEntry.groupBy({ by: ["kind"], where: { published: true }, _count: { _all: true } }),
      prisma.englishEntry.count({ where: { published: true, relations: { some: { type: "synonym" } } } }),
      prisma.englishEntry.count({ where: { published: true, relations: { some: { type: "antonym" } } } }),
    ]);
    const count = (kind: string) => groups.find((group) => group.kind === kind)?._count._all ?? 0;
    return {
      word: count("word"),
      idiom: count("idiom"),
      one_word: count("one_word"),
      spelling: count("spelling"),
      synonyms,
      antonyms,
      total: groups.reduce((sum, group) => sum + group._count._all, 0),
    };
  }, fromEntries(starterEntries()));
}

// Admin-written questions, as practice MCQs.
export async function getWrittenQuestions(topic?: string, limit = 200) {
  return readDb(async () => {
    const rows = await getPrisma().englishQuestion.findMany({
      where: { published: true, ...(topic ? { topic } : {}) },
      include: { options: { orderBy: { position: "asc" } } },
      take: limit,
      orderBy: { createdAt: "desc" },
    });
    return rows.filter((row) => row.options.some((option) => option.isCorrect) && row.options.length >= 2);
  }, []);
}
