import { getPrisma } from "@/lib/prisma";
import { starterCategories, starterEntryId, starterInputs } from "@/lib/english/seed";
import { slugify, validateEntry, type EntryInput } from "@/lib/english/validate";

// Database writes for the admin English manager. Callers must check
// requireAdmin() first.

type Prisma = ReturnType<typeof getPrisma>;
type Tx = Parameters<Parameters<Prisma["$transaction"]>[0]>[0];

const categoryName = (slug: string) => starterCategories.find((category) => category.slug === slug)?.name ?? slug.toUpperCase();

// Category ids for slugs, creating categories that do not exist yet (so a CSV
// can introduce a new exam).
async function categoryIds(tx: Tx, slugs: string[]) {
  const ids: string[] = [];
  for (const slug of slugs) {
    const category = await tx.englishExamCategory.upsert({
      where: { slug },
      create: { slug, name: categoryName(slug) },
      update: {},
      select: { id: true },
    });
    ids.push(category.id);
  }
  return ids;
}

function entryData(input: EntryInput) {
  return {
    kind: input.kind,
    headword: input.headword,
    hindi: input.hindi,
    transliteration: input.transliteration,
    definition: input.definition,
    example: input.example,
    exampleHindi: input.exampleHindi,
    literal: input.literal,
    partOfSpeech: input.partOfSpeech,
    difficulty: input.difficulty,
    variants: input.variants,
  };
}

async function replaceLinks(tx: Tx, entryId: string, input: EntryInput) {
  await tx.englishRelation.deleteMany({ where: { entryId } });
  await tx.englishEntryCategory.deleteMany({ where: { entryId } });
  const relations = [
    ...input.synonyms.map((text) => ({ entryId, type: "synonym", text })),
    ...input.antonyms.map((text) => ({ entryId, type: "antonym", text })),
  ];
  if (relations.length) await tx.englishRelation.createMany({ data: relations, skipDuplicates: true });
  const ids = await categoryIds(tx, input.categories);
  if (ids.length) await tx.englishEntryCategory.createMany({ data: ids.map((categoryId) => ({ entryId, categoryId })), skipDuplicates: true });
}

// Creates or updates by (kind, headword). Returns whether it was new.
export async function upsertEntry(input: EntryInput, options: { id?: string; published?: boolean } = {}) {
  const prisma = getPrisma();
  return prisma.$transaction(async (tx) => {
    const existing = await tx.englishEntry.findUnique({
      where: { kind_headword: { kind: input.kind, headword: input.headword } },
      select: { id: true },
    });
    const data = { ...entryData(input), ...(options.published === undefined ? {} : { published: options.published }) };
    const entry = existing
      ? await tx.englishEntry.update({ where: { id: existing.id }, data, select: { id: true } })
      : await tx.englishEntry.create({ data: { ...data, ...(options.id ? { id: options.id } : {}) }, select: { id: true } });
    await replaceLinks(tx, entry.id, input);
    return { id: entry.id, created: !existing };
  });
}

export class DuplicateEntryError extends Error {}

// Updates an entry by id (the kind or headword may change).
export async function updateEntry(id: string, input: EntryInput, published: boolean) {
  const prisma = getPrisma();
  return prisma.$transaction(async (tx) => {
    const clash = await tx.englishEntry.findUnique({
      where: { kind_headword: { kind: input.kind, headword: input.headword } },
      select: { id: true },
    });
    if (clash && clash.id !== id) throw new DuplicateEntryError(`"${input.headword}" already exists as this type.`);
    await tx.englishEntry.update({ where: { id }, data: { ...entryData(input), published } });
    await replaceLinks(tx, id, input);
    return { id };
  });
}

// Loads the starter set. Safe to run again: existing entries are updated with
// the starter text, using the same ids the site uses before loading.
export async function loadStarterSet() {
  const prisma = getPrisma();
  for (const [index, category] of starterCategories.entries()) {
    await prisma.englishExamCategory.upsert({
      where: { slug: category.slug },
      create: { slug: category.slug, name: category.name, sortOrder: index },
      update: {},
    });
  }
  let created = 0;
  let updated = 0;
  for (const raw of starterInputs()) {
    const result = validateEntry(raw);
    if (!result.ok) continue;
    const saved = await upsertEntry(result.value, { id: starterEntryId(result.value.kind, result.value.headword) });
    if (saved.created) created += 1;
    else updated += 1;
  }
  return { created, updated };
}

export function categorySlug(name: string) {
  return slugify(name);
}
