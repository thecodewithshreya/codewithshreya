// Shared types and fixed lists for the English Preparation module.

export const entryKinds = ["word", "idiom", "one_word", "spelling"] as const;
export type EntryKind = (typeof entryKinds)[number];

export const difficulties = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof difficulties)[number];

export const difficultyLabel: Record<Difficulty, string> = { easy: "Easy", medium: "Medium", hard: "Hard" };

export const kindLabel: Record<EntryKind, string> = {
  word: "Vocabulary word",
  idiom: "Idiom / phrase",
  one_word: "One word substitution",
  spelling: "Spelling",
};

// What a learner can practise. Synonyms and antonyms both come from "word" entries.
export const practiceTopics = ["synonym", "antonym", "meaning", "fill_blank", "idiom", "one_word", "spelling"] as const;
export type PracticeTopic = (typeof practiceTopics)[number];

export const practiceTopicLabel: Record<PracticeTopic, string> = {
  synonym: "Synonyms",
  antonym: "Antonyms",
  meaning: "Word meanings",
  fill_blank: "Fill in the blanks",
  idiom: "Idioms & phrases",
  one_word: "One word substitution",
  spelling: "Spelling correction",
};

export const questionTopics = ["synonym", "antonym", "idiom", "one_word", "spelling", "grammar", "general"] as const;
export type QuestionTopic = (typeof questionTopics)[number];

export const attemptModes = ["practice", "daily", "mock", "flashcards", "revision", "match"] as const;
export type AttemptMode = (typeof attemptModes)[number];

// Questions a learner aims to answer each day. Shown on the dashboard.
export const dailyTarget = 20;

export type ExamCategory = { id: string; slug: string; name: string };

export type VocabEntry = {
  id: string;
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
  categories: string[]; // category slugs
};

export type EntryFilter = {
  kind?: EntryKind;
  // Only words that have synonyms (or antonyms), for those two pages.
  has?: "synonyms" | "antonyms";
  q?: string;
  difficulty?: Difficulty;
  category?: string;
  page?: number;
  pageSize?: number;
};

export type EntryPage = {
  entries: VocabEntry[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
  // True when the database was unavailable or empty and the starter set is shown.
  fromStarterSet: boolean;
};

export type McqQuestion = {
  id: string;
  type: "mcq";
  topic: PracticeTopic | QuestionTopic;
  instruction: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation?: string;
  entryId?: string;
  questionId?: string;
};

export type MatchQuestion = {
  id: string;
  type: "match";
  topic: "match";
  instruction: string;
  pairs: { entryId: string; left: string; right: string }[];
};

export type PracticeQuestion = McqQuestion | MatchQuestion;

export function isEntryKind(value: unknown): value is EntryKind {
  return typeof value === "string" && (entryKinds as readonly string[]).includes(value);
}

export function isDifficulty(value: unknown): value is Difficulty {
  return typeof value === "string" && (difficulties as readonly string[]).includes(value);
}

export function isPracticeTopic(value: unknown): value is PracticeTopic {
  return typeof value === "string" && (practiceTopics as readonly string[]).includes(value);
}
