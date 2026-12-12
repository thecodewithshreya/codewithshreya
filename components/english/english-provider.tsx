"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  entryStatesFromAttempts,
  indiaDate,
  summarizeProgress,
  type AttemptAnswer,
  type AttemptRecord,
  type ProgressSummary,
} from "@/lib/english/progress";
import type { AttemptMode } from "@/lib/english/types";

// Anonymous learner state for the English module. There are no accounts: the
// browser keeps a random learner id, its bookmarks and a copy of its attempts,
// and syncs them to the server when the database is available.

const learnerKey = "cws-english-learner";
const bookmarksKey = "cws-english-bookmarks";
const attemptsKey = "cws-english-attempts";
const maxLocalAttempts = 300;

type EnglishContextValue = {
  learnerId: string | null;
  ready: boolean;
  bookmarks: string[];
  isBookmarked: (entryId: string) => boolean;
  toggleBookmark: (entryId: string) => void;
  localAttempts: AttemptRecord[];
  recordAttempt: (mode: AttemptMode, answers: AttemptAnswer[], durationSeconds?: number) => Promise<void>;
  englishFetch: (url: string, init?: RequestInit) => Promise<Response>;
  attemptsVersion: number;
};

const EnglishContext = createContext<EnglishContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: the session still works, it just is not saved.
  }
}

function newLearnerId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  // Fallback for old browsers: a v4-shaped id from Math.random.
  return "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
}

export function EnglishProvider({ children }: { children: ReactNode }) {
  const [learnerId, setLearnerId] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [localAttempts, setLocalAttempts] = useState<AttemptRecord[]>([]);
  const [attemptsVersion, setAttemptsVersion] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let id = "";
    try {
      id = window.localStorage.getItem(learnerKey) ?? "";
      if (!id) {
        id = newLearnerId();
        window.localStorage.setItem(learnerKey, id);
      }
    } catch {
      id = newLearnerId();
    }
    setLearnerId(id);
    setBookmarks(readJson<string[]>(bookmarksKey, []));
    setLocalAttempts(readJson<AttemptRecord[]>(attemptsKey, []));
    setReady(true);

    // Merge bookmarks saved on the server (if any) with the local list.
    fetch("/api/english/bookmarks", { headers: { "x-learner-id": id } })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { ids?: string[] } | null) => {
        if (!data?.ids?.length) return;
        setBookmarks((current) => {
          const merged = [...new Set([...current, ...data.ids!])];
          writeJson(bookmarksKey, merged);
          return merged;
        });
      })
      .catch(() => undefined);
  }, []);

  const englishFetch = useCallback(
    (url: string, init: RequestInit = {}) => {
      const headers = new Headers(init.headers);
      if (learnerId) headers.set("x-learner-id", learnerId);
      if (init.body && !headers.has("content-type")) headers.set("content-type", "application/json");
      return fetch(url, { ...init, headers });
    },
    [learnerId],
  );

  const toggleBookmark = useCallback(
    (entryId: string) => {
      const removing = bookmarks.includes(entryId);
      const next = removing ? bookmarks.filter((id) => id !== entryId) : [entryId, ...bookmarks];
      setBookmarks(next);
      writeJson(bookmarksKey, next);
      englishFetch(`/api/english/bookmarks?entryId=${encodeURIComponent(entryId)}`, { method: removing ? "DELETE" : "POST" }).catch(
        () => undefined,
      );
    },
    [bookmarks, englishFetch],
  );

  const recordAttempt = useCallback(
    async (mode: AttemptMode, answers: AttemptAnswer[], durationSeconds?: number) => {
      if (answers.length === 0) return;
      const now = new Date();
      const record: AttemptRecord = {
        mode,
        day: indiaDate(now),
        total: answers.length,
        correct: answers.filter((answer) => answer.correct).length,
        createdAt: now.toISOString(),
        answers,
      };
      setLocalAttempts((current) => {
        const next = [...current, record].slice(-maxLocalAttempts);
        writeJson(attemptsKey, next);
        return next;
      });
      try {
        await englishFetch("/api/english/attempts", {
          method: "POST",
          body: JSON.stringify({ mode, answers: answers.slice(0, 100), durationSeconds }),
        });
      } catch {
        // Saved locally; the server copy is best effort.
      }
      setAttemptsVersion((version) => version + 1);
    },
    [englishFetch],
  );

  const value = useMemo<EnglishContextValue>(
    () => ({
      learnerId,
      ready,
      bookmarks,
      isBookmarked: (entryId) => bookmarks.includes(entryId),
      toggleBookmark,
      localAttempts,
      recordAttempt,
      englishFetch,
      attemptsVersion,
    }),
    [learnerId, ready, bookmarks, toggleBookmark, localAttempts, recordAttempt, englishFetch, attemptsVersion],
  );

  return <EnglishContext.Provider value={value}>{children}</EnglishContext.Provider>;
}

export function useEnglish() {
  const context = useContext(EnglishContext);
  if (!context) throw new Error("useEnglish must be used inside EnglishProvider");
  return context;
}

export type ProgressView = ProgressSummary & { bookmarks: number; source: "server" | "browser" };

// Progress from the server, or computed from this browser's attempts when the
// server is unavailable. Word-level results (learned / to revise) fall back to
// the browser copy when the server has none, e.g. while the starter set is
// served without a database.
export function useEnglishProgress() {
  const { ready, learnerId, localAttempts, bookmarks, englishFetch, attemptsVersion } = useEnglish();
  const [progress, setProgress] = useState<ProgressView | null>(null);

  useEffect(() => {
    if (!ready || !learnerId) return;
    let cancelled = false;
    const local = summarizeProgress(localAttempts, entryStatesFromAttempts(localAttempts));

    englishFetch("/api/english/progress")
      .then((response) => (response.ok ? (response.json() as Promise<ProgressSummary & { bookmarks: number }>) : null))
      .catch(() => null)
      .then((server) => {
        if (cancelled) return;
        if (!server) {
          setProgress({ ...local, bookmarks: bookmarks.length, source: "browser" });
          return;
        }
        const noWordResults = server.wordsLearned + server.toRevise === 0;
        setProgress({
          ...server,
          ...(noWordResults ? { wordsLearned: local.wordsLearned, toRevise: local.toRevise, reviseIds: local.reviseIds } : {}),
          bookmarks: Math.max(server.bookmarks, bookmarks.length),
          source: "server",
        });
      });
    return () => {
      cancelled = true;
    };
    // localAttempts changes with attemptsVersion; bookmarks count is cheap to refresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, learnerId, attemptsVersion, bookmarks.length, englishFetch]);

  return progress;
}
