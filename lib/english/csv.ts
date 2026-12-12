import { validateEntry, type EntryInput } from "@/lib/english/validate";

// CSV import for vocabulary. The first row names the columns (any order, case
// insensitive). Lists inside a cell (synonyms, antonyms, variants, categories)
// are separated by semicolons. Excel's "Save as CSV UTF-8" produces this format.

export const csvColumns = [
  "type",
  "word",
  "hindi",
  "meaning",
  "example",
  "synonyms",
  "antonyms",
  "variants",
  "difficulty",
  "categories",
  "part_of_speech",
  "transliteration",
  "example_hindi",
  "literal",
] as const;

const aliases: Record<string, keyof EntryInput> = {
  type: "kind",
  kind: "kind",
  word: "headword",
  headword: "headword",
  idiom: "headword",
  answer: "headword",
  hindi: "hindi",
  hindi_meaning: "hindi",
  meaning: "definition",
  definition: "definition",
  description: "definition",
  explanation: "definition",
  example: "example",
  example_sentence: "example",
  sentence: "example",
  synonyms: "synonyms",
  antonyms: "antonyms",
  variants: "variants",
  misspellings: "variants",
  related: "variants",
  related_phrases: "variants",
  difficulty: "difficulty",
  level: "difficulty",
  categories: "categories",
  exams: "categories",
  exam_categories: "categories",
  part_of_speech: "partOfSpeech",
  pos: "partOfSpeech",
  transliteration: "transliteration",
  hindi_pronunciation: "transliteration",
  pronunciation: "transliteration",
  example_hindi: "exampleHindi",
  hindi_example: "exampleHindi",
  literal: "literal",
  literal_meaning: "literal",
};

export const csvTemplate = [
  csvColumns.join(","),
  'word,Candid,स्पष्टवादी,"Truthful and direct, even when the truth is unwelcome",Her candid review helped the team fix the real problem.,Frank; Outspoken; Blunt,Evasive; Guarded,,medium,ssc; banking,adjective,कैंडिड,उसकी स्पष्ट समीक्षा से टीम को असली समस्या सुधारने में मदद मिली।,',
  "idiom,Spill the beans,भेद खोल देना,Reveal a secret too early,The intern spilled the beans about the surprise party.,,,Let the cat out of the bag,easy,ssc,,,प्रशिक्षु ने सरप्राइज़ पार्टी का भेद खोल दिया।,फलियाँ गिरा देना",
  "one_word,Insomnia,अनिद्रा,Inability to sleep,Exam stress gave him insomnia for a week.,,,,easy,ssc; railway,noun,इनसोम्निया,परीक्षा के तनाव से उसे एक हफ़्ते तक अनिद्रा रही।,",
  "spelling,Accommodate,समायोजित करना,To provide room for,The hall can accommodate 300 students.,,,Acommodate; Accomodate; Acomodate,medium,ssc,verb,अकॉमोडेट,हॉल में 300 छात्र बैठ सकते हैं।,",
].join("\n");

export const maxImportRows = 2000;

// RFC 4180 parsing: quoted cells may contain commas, quotes ("") and newlines.
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const input = text.replace(/^﻿/, "");

  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];

    if (quoted) {
      if (char === '"' && input[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"' && cell === "") {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && input[index + 1] === "\n") index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((cells) => cells.some((value) => value.trim() !== ""));
}

export type CsvImportResult = {
  entries: { row: number; value: EntryInput }[];
  errors: { row: number; message: string }[];
};

export function readVocabularyCsv(text: string): CsvImportResult {
  const rows = parseCsv(text);
  if (rows.length < 2) return { entries: [], errors: [{ row: 1, message: "The file needs a header row and at least one data row." }] };
  if (rows.length - 1 > maxImportRows) {
    return { entries: [], errors: [{ row: 1, message: `Import at most ${maxImportRows} rows at a time.` }] };
  }

  const header = rows[0].map((name) => aliases[name.trim().toLowerCase().replace(/[\s-]+/g, "_")]);
  for (const required of ["kind", "headword", "hindi", "definition"] as const) {
    if (!header.includes(required)) {
      const shown = { kind: "type", headword: "word", hindi: "hindi", definition: "meaning" }[required];
      return { entries: [], errors: [{ row: 1, message: `Missing the "${shown}" column.` }] };
    }
  }

  const result: CsvImportResult = { entries: [], errors: [] };
  const seen = new Map<string, number>();

  rows.slice(1).forEach((cells, index) => {
    const rowNumber = index + 2;
    const raw: Record<string, unknown> = {};
    header.forEach((field, column) => {
      if (field) raw[field] = cells[column] ?? "";
    });

    const parsed = validateEntry(raw);
    if (!parsed.ok) {
      result.errors.push({ row: rowNumber, message: parsed.error });
      return;
    }

    const key = `${parsed.value.kind}:${parsed.value.headword.toLowerCase()}`;
    const earlier = seen.get(key);
    if (earlier) {
      result.errors.push({ row: rowNumber, message: `Duplicate of row ${earlier}.` });
      return;
    }
    seen.set(key, rowNumber);
    result.entries.push({ row: rowNumber, value: parsed.value });
  });

  return result;
}
