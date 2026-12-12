import { describe, expect, it } from "vitest";
import { csvTemplate, parseCsv, readVocabularyCsv } from "@/lib/english/csv";
import { blankOut, buildMatch, buildQuestions, dailyChallenge, questionFor, seededRng, wordsOfTheDay } from "@/lib/english/practice";
import {
  addDays,
  bestStreakFrom,
  entryStatesFromAttempts,
  nextReview,
  streakFrom,
  summarizeProgress,
  type AttemptRecord,
} from "@/lib/english/progress";
import { starterEntries, starterEntryId, starterInputs } from "@/lib/english/seed";
import { practiceTopics, type VocabEntry } from "@/lib/english/types";
import { toList, validateEntry } from "@/lib/english/validate";

describe("starter set", () => {
  it("every starter row passes validation", () => {
    const failures = starterInputs()
      .map((raw) => ({ raw, result: validateEntry(raw) }))
      .filter(({ result }) => !result.ok)
      .map(({ raw, result }) => `${String(raw.headword)}: ${result.ok ? "" : result.error}`);
    expect(failures).toEqual([]);
  });

  it("has the planned number of entries of each kind", () => {
    const entries = starterEntries();
    const count = (kind: string) => entries.filter((entry) => entry.kind === kind).length;
    expect(count("word")).toBe(100);
    expect(count("idiom")).toBe(45);
    expect(count("one_word")).toBe(45);
    expect(count("spelling")).toBe(40);
  });

  it("has unique ids and Hindi details for every entry", () => {
    const entries = starterEntries();
    expect(new Set(entries.map((entry) => entry.id)).size).toBe(entries.length);
    for (const entry of entries) {
      expect(entry.exampleHindi, entry.headword).not.toBe("");
      if (entry.kind === "idiom") expect(entry.literal, entry.headword).not.toBe("");
      else expect(entry.transliteration, entry.headword).not.toBe("");
      expect(entry.categories.length).toBe(6);
    }
  });

  it("builds stable ids", () => {
    expect(starterEntryId("idiom", "Break the ice")).toBe("seed-idiom-break-the-ice");
  });
});

describe("validateEntry", () => {
  const base = { kind: "word", headword: "Candid", hindi: "स्पष्टवादी", definition: "Truthful and direct" };

  it("normalises kinds, lists and categories", () => {
    const result = validateEntry({ ...base, kind: "One Word", synonyms: "Frank; frank; Blunt", categories: "SSC; Banking" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.kind).toBe("one_word");
    expect(result.value.synonyms).toEqual([]); // only words keep synonyms
    expect(result.value.categories).toEqual(["ssc", "banking"]);
    expect(toList("Frank; frank; Blunt")).toEqual(["Frank", "Blunt"]);
  });

  it("rejects missing fields, bad difficulty and long text", () => {
    expect(validateEntry({ ...base, hindi: "" })).toMatchObject({ ok: false });
    expect(validateEntry({ ...base, difficulty: "extreme" })).toMatchObject({ ok: false });
    expect(validateEntry({ ...base, definition: "x".repeat(601) })).toMatchObject({ ok: false });
    expect(validateEntry({ ...base, kind: "phrase" })).toMatchObject({ ok: false });
  });

  it("needs three misspellings for spelling entries and drops the correct one", () => {
    expect(validateEntry({ ...base, kind: "spelling", variants: "Candit; Candid" })).toMatchObject({ ok: false });
    const result = validateEntry({ ...base, kind: "spelling", variants: "Candit; Kandid; Candidd; Candid" });
    expect(result.ok && result.value.variants).toEqual(["Candit", "Kandid", "Candidd"]);
  });

  it("keeps the literal meaning only for idioms", () => {
    const word = validateEntry({ ...base, literal: "something" });
    expect(word.ok && word.value.literal).toBe("");
  });
});

describe("CSV import", () => {
  it("parses quoted fields, commas and a BOM", () => {
    expect(parseCsv('﻿a,b\n"x, y","say ""hi"""\n')).toEqual([
      ["a", "b"],
      ["x, y", 'say "hi"'],
    ]);
  });

  it("reads the template without errors", () => {
    const result = readVocabularyCsv(csvTemplate);
    expect(result.errors).toEqual([]);
    expect(result.entries.map((entry) => entry.value.kind)).toEqual(["word", "idiom", "one_word", "spelling"]);
    expect(result.entries[0].value.exampleHindi).not.toBe("");
    expect(result.entries[1].value.literal).toBe("फलियाँ गिरा देना");
  });

  it("reports row errors, duplicates and missing columns", () => {
    const csv = ["type,word,hindi,meaning", "word,Calm,शांत,Peaceful", "word,calm,शांत,Peaceful", "word,Empty,,No Hindi"].join("\n");
    const result = readVocabularyCsv(csv);
    expect(result.entries).toHaveLength(1);
    expect(result.errors.map((error) => error.row)).toEqual([3, 4]);
    expect(readVocabularyCsv("type,word\nword,Calm").errors[0].message).toMatch(/hindi/);
  });
});

describe("practice questions", () => {
  const pool = starterEntries();

  it("makes valid MCQs for every topic", () => {
    for (const topic of practiceTopics) {
      const questions = buildQuestions(pool, { topics: [topic], count: 8, seed: 42 });
      expect(questions.length, topic).toBe(8);
      for (const question of questions) {
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options.map((option) => option.toLowerCase())).size).toBe(4);
        expect(question.answer).toBeGreaterThanOrEqual(0);
        expect(question.entryId).toBeTruthy();
      }
    }
  });

  it("puts the correct synonym among the options and no other synonym", () => {
    const abandon = pool.find((entry) => entry.headword === "Abandon")!;
    const question = questionFor("synonym", abandon, pool, seededRng(1))!;
    const correct = question.options[question.answer];
    expect(abandon.synonyms).toContain(correct);
    expect(question.options.filter((option) => abandon.synonyms.includes(option))).toEqual([correct]);
  });

  it("is deterministic for a seed and varies between seeds", () => {
    const first = buildQuestions(pool, { topics: ["meaning"], count: 5, seed: 7 });
    expect(buildQuestions(pool, { topics: ["meaning"], count: 5, seed: 7 })).toEqual(first);
    expect(buildQuestions(pool, { topics: ["meaning"], count: 5, seed: 8 })).not.toEqual(first);
  });

  it("blanks only exact matches", () => {
    expect(blankOut("Be wary of offers.", "Wary")).toBe("Be _____ of offers.");
    expect(blankOut("She abhors cheating.", "Abhor")).toBeNull();
  });

  it("builds the same daily challenge and words for a day", () => {
    expect(dailyChallenge(pool, "2026-12-11")).toEqual(dailyChallenge([...pool].reverse(), "2026-12-11"));
    expect(dailyChallenge(pool, "2026-12-11")).toHaveLength(10);
    expect(wordsOfTheDay(pool, "2026-12-11")).toEqual(wordsOfTheDay(pool, "2026-12-11"));
    expect(wordsOfTheDay(pool, "2026-12-11").every((entry) => entry.kind === "word")).toBe(true);
  });

  it("builds match rounds with distinct Hindi meanings", () => {
    const match = buildMatch(pool, 3)!;
    expect(match.pairs).toHaveLength(5);
    expect(new Set(match.pairs.map((pair) => pair.right)).size).toBe(5);
  });

  it("can focus on given entries", () => {
    const focus = pool.filter((entry) => entry.kind === "spelling").slice(0, 3);
    const questions = buildQuestions(pool, { topics: ["spelling"], count: 10, seed: 1, focus });
    expect(questions.map((question) => question.entryId).sort()).toEqual(focus.map((entry) => entry.id).sort());
  });
});

describe("progress", () => {
  const attempt = (day: string, total: number, correct: number, answers: AttemptRecord["answers"] = [], time = "10:00"): AttemptRecord => ({
    mode: "practice",
    day,
    total,
    correct,
    createdAt: `${day}T${time}:00.000Z`,
    answers,
  });

  it("counts streaks back from today or yesterday", () => {
    expect(streakFrom(["2026-12-09", "2026-12-10", "2026-12-11"], "2026-12-11")).toBe(3);
    expect(streakFrom(["2026-12-09", "2026-12-10"], "2026-12-11")).toBe(2);
    expect(streakFrom(["2026-12-08"], "2026-12-11")).toBe(0);
    expect(bestStreakFrom(["2026-12-01", "2026-12-02", "2026-12-05", "2026-12-06", "2026-12-07"])).toBe(3);
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("keeps the latest result per entry", () => {
    const states = entryStatesFromAttempts([
      attempt("2026-12-10", 1, 0, [{ entryId: "a", type: "mcq", correct: false }]),
      attempt("2026-12-11", 2, 1, [{ entryId: "a", type: "mcq", correct: true }, { entryId: "b", type: "mcq", correct: false }]),
    ]);
    expect(states).toEqual([
      { entryId: "a", lastCorrect: true },
      { entryId: "b", lastCorrect: false },
    ]);
  });

  it("summarises totals, accuracy and the week", () => {
    const attempts = [attempt("2026-12-10", 10, 7), attempt("2026-12-11", 10, 9)];
    const summary = summarizeProgress(attempts, [{ entryId: "a", lastCorrect: true }, { entryId: "b", lastCorrect: false }], new Date("2026-12-11T12:00:00Z"));
    expect(summary).toMatchObject({ today: "2026-12-11", todayAnswered: 10, answered: 20, correct: 16, incorrect: 4, accuracy: 80, streak: 2, wordsLearned: 1, toRevise: 1, reviseIds: ["b"] });
    expect(summary.weekly).toHaveLength(7);
    expect(summary.weekly[5]).toMatchObject({ day: "2026-12-10", answered: 10, correct: 7 });
  });

  it("schedules reviews further apart after correct answers", () => {
    const now = new Date("2026-12-11T00:00:00Z");
    expect(nextReview(0, false, now)).toEqual(now);
    const day = 24 * 60 * 60 * 1000;
    expect(nextReview(1, true, now).getTime() - now.getTime()).toBe(day);
    expect(nextReview(3, true, now).getTime() - now.getTime()).toBe(7 * day);
    expect(nextReview(9, true, now).getTime() - now.getTime()).toBe(30 * day);
  });
});

export const sampleEntry: VocabEntry = {
  id: "x",
  kind: "word",
  headword: "Brave",
  hindi: "बहादुर",
  transliteration: "ब्रेव",
  definition: "Ready to face danger",
  example: "The brave girl saved the dog.",
  exampleHindi: "बहादुर लड़की ने कुत्ते को बचाया।",
  literal: "",
  partOfSpeech: "adjective",
  difficulty: "easy",
  variants: [],
  synonyms: ["Courageous", "Fearless", "Bold"],
  antonyms: ["Cowardly"],
  categories: [],
};
