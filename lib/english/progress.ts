import { indiaDate } from "@/lib/daily-question";
import { dailyTarget, type AttemptMode } from "@/lib/english/types";

// Progress maths shared by the server (attempts stored in Postgres) and the
// browser (attempts kept in localStorage when the database is unavailable).

export { indiaDate };

export type AttemptAnswer = { entryId?: string; questionId?: string; type: string; correct: boolean };

export type AttemptRecord = {
  mode: AttemptMode;
  day: string; // India date, YYYY-MM-DD
  total: number;
  correct: number;
  createdAt: string; // ISO time
  answers?: AttemptAnswer[];
};

// The latest result per entry: true if the learner last answered it correctly.
export type EntryState = { entryId: string; lastCorrect: boolean };

export type ProgressSummary = {
  today: string;
  todayAnswered: number;
  dailyTarget: number;
  wordsLearned: number;
  toRevise: number;
  reviseIds: string[];
  streak: number;
  bestStreak: number;
  answered: number;
  correct: number;
  incorrect: number;
  accuracy: number; // 0-100
  tests: number;
  weekly: { day: string; label: string; answered: number; correct: number }[];
  lastMode: AttemptMode | null;
};

export function addDays(day: string, delta: number) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + delta);
  return date.toISOString().slice(0, 10);
}

// Days in a row with at least one attempt, counting back from today. A streak
// still counts if today has no attempt yet but yesterday did.
export function streakFrom(days: Iterable<string>, today: string) {
  const active = new Set(days);
  let cursor = active.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (active.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function bestStreakFrom(days: Iterable<string>) {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  let previous = "";
  for (const day of sorted) {
    run = previous && addDays(previous, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return best;
}

// Latest result per entry, from attempts in any order.
export function entryStatesFromAttempts(attempts: AttemptRecord[]): EntryState[] {
  const latest = new Map<string, { at: string; correct: boolean }>();
  for (const attempt of attempts) {
    for (const answer of attempt.answers ?? []) {
      if (!answer.entryId) continue;
      const previous = latest.get(answer.entryId);
      if (!previous || previous.at <= attempt.createdAt) latest.set(answer.entryId, { at: attempt.createdAt, correct: answer.correct });
    }
  }
  return [...latest].map(([entryId, value]) => ({ entryId, lastCorrect: value.correct }));
}

const weekdayLabel = (day: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));

export function summarizeProgress(attempts: AttemptRecord[], states: EntryState[], now = new Date()): ProgressSummary {
  const today = indiaDate(now);
  const days = attempts.map((attempt) => attempt.day);
  const answered = attempts.reduce((sum, attempt) => sum + attempt.total, 0);
  const correct = attempts.reduce((sum, attempt) => sum + attempt.correct, 0);
  const latest = [...attempts].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];

  const weekly = Array.from({ length: 7 }, (_, index) => {
    const day = addDays(today, index - 6);
    const onDay = attempts.filter((attempt) => attempt.day === day);
    return {
      day,
      label: weekdayLabel(day),
      answered: onDay.reduce((sum, attempt) => sum + attempt.total, 0),
      correct: onDay.reduce((sum, attempt) => sum + attempt.correct, 0),
    };
  });

  const revise = states.filter((state) => !state.lastCorrect).map((state) => state.entryId);

  return {
    today,
    todayAnswered: weekly[6].answered,
    dailyTarget,
    wordsLearned: states.filter((state) => state.lastCorrect).length,
    toRevise: revise.length,
    reviseIds: revise.slice(0, 200),
    streak: streakFrom(days, today),
    bestStreak: bestStreakFrom(days),
    answered,
    correct,
    incorrect: answered - correct,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
    tests: attempts.filter((attempt) => attempt.mode === "mock").length,
    weekly,
    lastMode: latest?.mode ?? null,
  };
}

// Spaced repetition: after a correct answer wait 1, 3, 7, 14, then 30 days;
// after a wrong one, ask again the same day.
const reviewDays = [1, 3, 7, 14, 30];

export function nextReview(streak: number, correct: boolean, now = new Date()) {
  if (!correct) return now;
  const days = reviewDays[Math.min(streak, reviewDays.length) - 1] ?? 1;
  return new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
}

export const maxAnswersPerAttempt = 100;
