import { seedCategories, seedIdioms, seedOneWords, seedSpellings, seedWords } from "@/lib/english/seed-data";
import { seedIdiomsHindi, seedOneWordsHindi, seedSpellingsHindi, seedWordsHindi } from "@/lib/english/seed-hindi";
import type { Difficulty, EntryKind, ExamCategory, VocabEntry } from "@/lib/english/types";
import { slugify, validateEntry, type EntryInput } from "@/lib/english/validate";

// Turns the starter text in seed-data.ts and seed-hindi.ts into validated
// entries. The starter set is general exam vocabulary, so every entry is tagged
// with every exam category; admins can narrow that down after loading it.

const difficultyCode: Record<string, Difficulty> = { e: "easy", m: "medium", h: "hard" };

function rows(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split("|").map((field) => field.trim()));
}

function hindiExtras(text: string) {
  return new Map(rows(text).map(([headword, second = "", third = ""]) => [headword.toLowerCase(), { second, third }]));
}

const allCategories = seedCategories.map((category) => category.slug);

export const starterCategories: ExamCategory[] = seedCategories.map((category) => ({
  id: `seed-${category.slug}`,
  slug: category.slug,
  name: category.name,
}));

function raw(kind: EntryKind, fields: Partial<Record<keyof EntryInput, unknown>>, difficulty: string) {
  return { ...fields, kind, difficulty: difficultyCode[difficulty] ?? "medium", categories: allCategories };
}

// Raw starter rows, in the shape the admin API and the CSV import accept.
export function starterInputs() {
  const words = hindiExtras(seedWordsHindi);
  const idioms = hindiExtras(seedIdiomsHindi);
  const oneWords = hindiExtras(seedOneWordsHindi);
  const spellings = hindiExtras(seedSpellingsHindi);

  return [
    ...rows(seedWords).map(([headword, partOfSpeech, hindi, definition, example, synonyms, antonyms, level]) => {
      const extra = words.get(headword.toLowerCase());
      return raw("word", {
        headword, partOfSpeech, hindi, definition, example, synonyms, antonyms,
        transliteration: extra?.second, exampleHindi: extra?.third,
      }, level);
    }),
    ...rows(seedIdioms).map(([headword, hindi, definition, example, variants, level]) => {
      const extra = idioms.get(headword.toLowerCase());
      return raw("idiom", {
        headword, hindi, definition, example, variants, partOfSpeech: "idiom",
        literal: extra?.second, exampleHindi: extra?.third,
      }, level);
    }),
    ...rows(seedOneWords).map(([headword, partOfSpeech, hindi, definition, example, level]) => {
      const extra = oneWords.get(headword.toLowerCase());
      return raw("one_word", {
        headword, partOfSpeech, hindi, definition, example,
        transliteration: extra?.second, exampleHindi: extra?.third,
      }, level);
    }),
    ...rows(seedSpellings).map(([headword, hindi, definition, example, variants, level]) => {
      const extra = spellings.get(headword.toLowerCase());
      return raw("spelling", {
        headword, hindi, definition, example, variants,
        transliteration: extra?.second, exampleHindi: extra?.third,
      }, level);
    }),
  ];
}

export function starterEntryId(kind: EntryKind, headword: string) {
  return `seed-${kind}-${slugify(headword)}`;
}

let cache: VocabEntry[] | null = null;

// The starter set as display entries. Invalid rows are skipped here; the seed
// test makes sure there are none.
export function starterEntries(): VocabEntry[] {
  if (cache) return cache;
  cache = starterInputs().flatMap((input) => {
    const result = validateEntry(input);
    if (!result.ok) return [];
    const { value } = result;
    return [{ id: starterEntryId(value.kind, value.headword), ...value }];
  });
  return cache;
}
