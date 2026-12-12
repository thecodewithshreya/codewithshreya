import type { McqQuestion, MatchQuestion, PracticeQuestion, PracticeTopic, VocabEntry } from "@/lib/english/types";

// Builds practice questions from vocabulary entries. Pure and seeded, so the
// daily challenge is the same for everyone on a given India date and tests can
// pin the output.

export type Rng = () => number;

export function seededRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(text: string) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function shuffle<T>(items: readonly T[], rng: Rng) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(rng() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

function pick<T>(items: readonly T[], rng: Rng) {
  return items[Math.floor(rng() * items.length)];
}

// Up to `count` distinct options from candidates, skipping anything in `exclude`
// (case-insensitive).
function distractors(candidates: string[], exclude: string[], count: number, rng: Rng) {
  const blocked = new Set(exclude.map((item) => item.toLowerCase()));
  const chosen: string[] = [];
  for (const candidate of shuffle(candidates, rng)) {
    const key = candidate.toLowerCase();
    if (blocked.has(key)) continue;
    blocked.add(key);
    chosen.push(candidate);
    if (chosen.length === count) break;
  }
  return chosen;
}

function mcq(
  rng: Rng,
  base: Omit<McqQuestion, "type" | "options" | "answer">,
  correct: string,
  wrong: string[],
): McqQuestion | null {
  if (wrong.length < 3) return null;
  const options = shuffle([correct, ...wrong.slice(0, 3)], rng);
  return { ...base, type: "mcq", options, answer: options.indexOf(correct) };
}

const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

const explain = (entry: VocabEntry) =>
  `${entry.headword} (${entry.hindi}): ${sentence(entry.definition)}${entry.example ? ` Example: ${entry.example}` : ""}`;

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// The example sentence with the headword blanked out, if it contains the word
// exactly (not an inflected form, which would make the answer ambiguous).
export function blankOut(example: string, headword: string) {
  const pattern = new RegExp(`\\b${escapeRegExp(headword)}\\b`, "i");
  return pattern.test(example) ? example.replace(pattern, "_____") : null;
}

export function questionFor(topic: PracticeTopic, entry: VocabEntry, pool: VocabEntry[], rng: Rng): McqQuestion | null {
  const others = pool.filter((other) => other.id !== entry.id);
  const sameKind = others.filter((other) => other.kind === entry.kind);
  const id = `${topic}:${entry.id}`;
  const common = { id, topic, entryId: entry.id, explanation: explain(entry) };

  switch (topic) {
    case "synonym": {
      if (entry.kind !== "word" || entry.synonyms.length === 0) return null;
      const correct = pick(entry.synonyms, rng);
      const wrong = [
        ...distractors(entry.antonyms, [], 1, rng),
        ...distractors(
          sameKind.flatMap((other) => [other.headword, ...other.synonyms]),
          [entry.headword, ...entry.synonyms, ...entry.antonyms],
          3,
          rng,
        ),
      ];
      return mcq(rng, { ...common, instruction: "Choose the word most similar in meaning to", prompt: entry.headword }, correct, wrong);
    }
    case "antonym": {
      if (entry.kind !== "word" || entry.antonyms.length === 0) return null;
      const correct = pick(entry.antonyms, rng);
      const wrong = [
        ...distractors(entry.synonyms, [], 1, rng),
        ...distractors(
          sameKind.flatMap((other) => [other.headword, ...other.antonyms]),
          [entry.headword, ...entry.synonyms, ...entry.antonyms],
          3,
          rng,
        ),
      ];
      return mcq(rng, { ...common, instruction: "Choose the word opposite in meaning to", prompt: entry.headword }, correct, wrong);
    }
    case "meaning": {
      if (entry.kind !== "word") return null;
      const wrong = distractors(sameKind.map((other) => other.definition), [entry.definition], 3, rng);
      return mcq(rng, { ...common, instruction: "Choose the correct meaning of", prompt: entry.headword }, entry.definition, wrong);
    }
    case "fill_blank": {
      if (entry.kind !== "word" || !entry.example) return null;
      const sentence = blankOut(entry.example, entry.headword);
      if (!sentence) return null;
      const samePos = sameKind.filter((other) => other.partOfSpeech === entry.partOfSpeech);
      const wrong = distractors((samePos.length >= 3 ? samePos : sameKind).map((other) => other.headword), [entry.headword], 3, rng);
      return mcq(rng, { ...common, instruction: "Fill in the blank with the most suitable word", prompt: sentence }, entry.headword, wrong);
    }
    case "idiom": {
      if (entry.kind !== "idiom") return null;
      const wrong = distractors(sameKind.map((other) => other.definition), [entry.definition], 3, rng);
      return mcq(rng, { ...common, instruction: "Choose the meaning of the idiom", prompt: entry.headword }, entry.definition, wrong);
    }
    case "one_word": {
      if (entry.kind !== "one_word") return null;
      const wrong = distractors(sameKind.map((other) => other.headword), [entry.headword], 3, rng);
      return mcq(rng, { ...common, instruction: "Choose one word for", prompt: entry.definition }, entry.headword, wrong);
    }
    case "spelling": {
      if (entry.kind !== "spelling" || entry.variants.length < 3) return null;
      const wrong = distractors(entry.variants, [entry.headword], 3, rng);
      return mcq(
        rng,
        { ...common, instruction: "Choose the correctly spelt word", prompt: `Meaning: ${entry.definition} (${entry.hindi})` },
        entry.headword,
        wrong,
      );
    }
  }
}

export const topicsForKind = {
  word: ["synonym", "antonym", "meaning", "fill_blank"],
  idiom: ["idiom"],
  one_word: ["one_word"],
  spelling: ["spelling"],
} as const satisfies Record<VocabEntry["kind"], readonly PracticeTopic[]>;

export type BuildOptions = {
  topics: readonly PracticeTopic[];
  count: number;
  seed: number;
  // Entries to ask about; distractors still come from the whole pool.
  focus?: VocabEntry[];
};

// MCQs over the pool, spread across the requested topics, at most one per entry.
export function buildQuestions(pool: VocabEntry[], options: BuildOptions): McqQuestion[] {
  const rng = seededRng(options.seed);
  const candidates = shuffle(options.focus ?? pool, rng);
  const questions: McqQuestion[] = [];
  const used = new Set<string>();
  let topicIndex = 0;

  // Rotate through topics so a mixed test is balanced; give up on a topic once
  // no entry can produce a question for it.
  const exhausted = new Set<PracticeTopic>();
  while (questions.length < options.count && exhausted.size < options.topics.length) {
    const topic = options.topics[topicIndex % options.topics.length];
    topicIndex += 1;
    if (exhausted.has(topic)) continue;

    let made: McqQuestion | null = null;
    for (const entry of candidates) {
      if (used.has(entry.id)) continue;
      made = questionFor(topic, entry, pool, rng);
      if (made) {
        used.add(entry.id);
        break;
      }
    }
    if (made) questions.push(made);
    else exhausted.add(topic);
  }
  return questions;
}

// "Match the following": headwords on the left, Hindi meanings on the right.
export function buildMatch(pool: VocabEntry[], seed: number, size = 5): MatchQuestion | null {
  const rng = seededRng(seed);
  const chosen: VocabEntry[] = [];
  const hindiSeen = new Set<string>();
  for (const entry of shuffle(pool, rng)) {
    if (hindiSeen.has(entry.hindi)) continue;
    hindiSeen.add(entry.hindi);
    chosen.push(entry);
    if (chosen.length === size) break;
  }
  if (chosen.length < 3) return null;
  return {
    id: `match:${chosen.map((entry) => entry.id).join(",")}`,
    type: "match",
    topic: "match",
    instruction: "Match each word with its Hindi meaning",
    pairs: chosen.map((entry) => ({ entryId: entry.id, left: entry.headword, right: entry.hindi })),
  };
}

// The words shown on the Daily Vocabulary page for an India date.
export function wordsOfTheDay(pool: VocabEntry[], day: string, count = 5) {
  const words = pool.filter((entry) => entry.kind === "word").sort((a, b) => a.id.localeCompare(b.id));
  return shuffle(words, seededRng(hashSeed(`words:${day}`))).slice(0, count);
}

export const dailyTopics: PracticeTopic[] = ["synonym", "antonym", "meaning", "fill_blank", "idiom", "one_word", "spelling"];

// The daily challenge: ten mixed questions, the same for every learner that day.
export function dailyChallenge(pool: VocabEntry[], day: string): PracticeQuestion[] {
  const sorted = [...pool].sort((a, b) => a.id.localeCompare(b.id));
  return buildQuestions(sorted, { topics: dailyTopics, count: 10, seed: hashSeed(`daily:${day}`) });
}

export type WrittenQuestionRow = {
  id: string;
  topic: string;
  question: string;
  explanation: string;
  entryId: string | null;
  options: { text: string; isCorrect: boolean }[];
};

// Admin-written questions in the same shape as generated ones.
export function writtenToMcq(rows: WrittenQuestionRow[], rng: Rng): McqQuestion[] {
  return rows.map((row) => {
    const options = shuffle(row.options, rng);
    return {
      id: `q:${row.id}`,
      type: "mcq",
      topic: row.topic as McqQuestion["topic"],
      instruction: "Choose the correct answer",
      prompt: row.question,
      options: options.map((option) => option.text),
      answer: options.findIndex((option) => option.isCorrect),
      explanation: row.explanation || undefined,
      entryId: row.entryId ?? undefined,
      questionId: row.id,
    };
  });
}
