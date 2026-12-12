import { difficulties, entryKinds, isDifficulty, isEntryKind, type Difficulty, type EntryKind } from "@/lib/english/types";

// Server-side validation for vocabulary entries. Used by the admin API, the CSV
// import and the starter set, so all three accept exactly the same data.
// Length limits match the VarChar sizes in prisma/schema.prisma.

export const entryLimits = {
  headword: 200,
  hindi: 300,
  transliteration: 120,
  definition: 600,
  example: 600,
  exampleHindi: 600,
  literal: 300,
  partOfSpeech: 30,
  relation: 120,
  relations: 12,
  variant: 200,
  variants: 10,
  categories: 20,
} as const;

export type EntryInput = {
  kind: EntryKind;
  headword: string;
  hindi: string;
  transliteration: string;
  definition: string;
  example: string;
  exampleHindi: string;
  literal: string;
  partOfSpeech: string;
  difficulty: Difficulty;
  variants: string[];
  synonyms: string[];
  antonyms: string[];
  categories: string[];
};

type Result = { ok: true; value: EntryInput } | { ok: false; error: string };

const clean = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

// Lists arrive as arrays (JSON) or as "a; b; c" strings (CSV, forms).
export function toList(value: unknown) {
  const items = Array.isArray(value) ? value : typeof value === "string" ? value.split(";") : [];
  const seen = new Set<string>();
  return items
    .map(clean)
    .filter((item) => {
      const key = item.toLowerCase();
      if (!item || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export function validateEntry(raw: Record<string, unknown>): Result {
  const kindValue = clean(raw.kind).toLowerCase().replace(/[\s-]+/g, "_");
  if (!isEntryKind(kindValue)) return { ok: false, error: `Type must be one of: ${entryKinds.join(", ")}.` };
  const kind = kindValue;

  const value: EntryInput = {
    kind,
    headword: clean(raw.headword),
    hindi: clean(raw.hindi),
    transliteration: clean(raw.transliteration),
    definition: clean(raw.definition),
    example: clean(raw.example),
    exampleHindi: clean(raw.exampleHindi),
    literal: kind === "idiom" ? clean(raw.literal) : "",
    partOfSpeech: clean(raw.partOfSpeech).toLowerCase(),
    difficulty: "medium",
    variants: toList(raw.variants),
    synonyms: kind === "word" ? toList(raw.synonyms) : [],
    antonyms: kind === "word" ? toList(raw.antonyms) : [],
    categories: toList(raw.categories).map(slugify).filter(Boolean),
  };

  const difficulty = clean(raw.difficulty).toLowerCase() || "medium";
  if (!isDifficulty(difficulty)) return { ok: false, error: `Difficulty must be one of: ${difficulties.join(", ")}.` };
  value.difficulty = difficulty;

  const label = kind === "one_word" ? "Answer word" : kind === "idiom" ? "Idiom" : "Word";
  if (!value.headword) return { ok: false, error: `${label} is required.` };
  if (!value.hindi) return { ok: false, error: "Hindi meaning is required." };
  if (!value.definition) {
    return { ok: false, error: kind === "one_word" ? "Description is required." : "English meaning is required." };
  }

  for (const field of ["headword", "hindi", "transliteration", "definition", "example", "exampleHindi", "literal", "partOfSpeech"] as const) {
    if (value[field].length > entryLimits[field]) {
      return { ok: false, error: `${field} is longer than ${entryLimits[field]} characters.` };
    }
  }

  for (const [name, list, max, itemMax] of [
    ["synonyms", value.synonyms, entryLimits.relations, entryLimits.relation],
    ["antonyms", value.antonyms, entryLimits.relations, entryLimits.relation],
    ["variants", value.variants, entryLimits.variants, entryLimits.variant],
    ["categories", value.categories, entryLimits.categories, 40],
  ] as const) {
    if (list.length > max) return { ok: false, error: `At most ${max} ${name}.` };
    if (list.some((item) => item.length > itemMax)) return { ok: false, error: `Each of the ${name} must be under ${itemMax} characters.` };
  }

  if (kind === "spelling") {
    const misspellings = value.variants.filter((item) => item.toLowerCase() !== value.headword.toLowerCase());
    if (misspellings.length < 3) return { ok: false, error: "Spelling entries need at least three wrong spellings (variants)." };
    value.variants = misspellings;
  }

  return { ok: true, value };
}
