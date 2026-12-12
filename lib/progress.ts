import { useEffect, useState } from "react";

// Learning progress lives only in this browser's localStorage. Every access is
// guarded because storage can be blocked (private windows, strict settings).

const readArticlesKey = "codewithshreya-read-articles";
const quizBestPrefix = "codewithshreya-quiz-best-";
const changeEvent = "codewithshreya-progress-change";

export function quizBestKey(slug: string) {
  return `${quizBestPrefix}${slug}`;
}

export function getReadArticles(): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(readArticlesKey) ?? "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, string>)
      : {};
  } catch {
    return {};
  }
}

export function markArticleRead(slug: string) {
  const read = getReadArticles();
  if (read[slug]) return;

  write(readArticlesKey, JSON.stringify({ ...read, [slug]: new Date().toISOString() }));
}

export function getQuizBest(slug: string): number | null {
  try {
    const stored = window.localStorage.getItem(quizBestKey(slug));
    return stored !== null && Number.isFinite(Number(stored)) ? Number(stored) : null;
  } catch {
    return null;
  }
}

export function saveQuizBest(slug: string, score: number) {
  const best = getQuizBest(slug);
  if (best !== null && score <= best) return;

  write(quizBestKey(slug), String(score));
}

const pyqAttemptsKey = "codewithshreya-pyq-attempts";
const pyqResumeKey = "codewithshreya-pyq-resume";

export type PyqAttempt = "correct" | "wrong";

// Topic-wise PYQ practice: the latest result for each question id.
export function getPyqAttempts(): Record<string, PyqAttempt> {
  const parsed = readJson(pyqAttemptsKey);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

  return Object.fromEntries(
    Object.entries(parsed).filter((entry): entry is [string, PyqAttempt] => entry[1] === "correct" || entry[1] === "wrong"),
  );
}

export function savePyqAttempt(id: string, attempt: PyqAttempt) {
  const attempts = getPyqAttempts();
  if (attempts[id] === attempt) return;

  write(pyqAttemptsKey, JSON.stringify({ ...attempts, [id]: attempt }));
}

export function clearPyqAttempts(ids: string[]) {
  const attempts = getPyqAttempts();
  for (const id of ids) delete attempts[id];
  write(pyqAttemptsKey, JSON.stringify(attempts));
}

export type PyqResume = { href: string; title: string; position: number; total: number };

// Where the reader last practised, for the "Continue" banner on /pyq/practice.
export function getPyqResume(): PyqResume | null {
  const parsed = readJson(pyqResumeKey) as Partial<PyqResume> | null;

  return parsed &&
    typeof parsed.href === "string" &&
    parsed.href.startsWith("/pyq/practice/") &&
    typeof parsed.title === "string" &&
    typeof parsed.position === "number" &&
    typeof parsed.total === "number"
    ? { href: parsed.href, title: parsed.title, position: parsed.position, total: parsed.total }
    : null;
}

export function savePyqResume(resume: PyqResume) {
  write(pyqResumeKey, JSON.stringify(resume));
}

// Re-reads a progress value on mount and whenever progress changes in this tab or another one.
export function useProgress<T>(read: () => T, initial: T): T {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    const update = () => setValue(read());
    update();

    window.addEventListener(changeEvent, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(changeEvent, update);
      window.removeEventListener("storage", update);
    };
    // `read` is expected to be stable for the component's lifetime.
  }, []);

  return value;
}

function readJson(key: string): unknown {
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    window.dispatchEvent(new Event(changeEvent));
  } catch {
    // Progress is a convenience; ignore storage failures.
  }
}
