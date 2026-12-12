"use client";

import { ArrowRight, CheckCircle2, Clock, LoaderCircle, Play, RotateCcw, Trophy, XCircle } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useEnglish, useEnglishProgress } from "@/components/english/english-provider";
import type { AttemptAnswer } from "@/lib/english/progress";
import type { AttemptMode, MatchQuestion, McqQuestion, PracticeQuestion } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

// Plays practice sets from /api/english/practice: MCQs (including fill in the
// blanks) and match-the-following. Mock tests are timed and show answers only
// at the end. Results are saved through the English provider.

type ApiMode = "practice" | "daily" | "mock" | "revision" | "match";

export type PracticePlayerProps = {
  mode?: ApiMode;
  query?: Record<string, string | number | undefined>;
  ids?: string[];
  // Use this learner's "to revise" list as ids.
  revisionList?: boolean;
  timerSeconds?: number;
  title?: string;
  description?: string;
  startLabel?: string;
  autoStart?: boolean;
};

type Phase = "idle" | "loading" | "playing" | "finished" | "empty" | "error";

const attemptMode: Record<ApiMode, AttemptMode> = {
  practice: "practice",
  daily: "daily",
  mock: "mock",
  revision: "revision",
  match: "match",
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function shuffled<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

// Answers chosen so far: option index for MCQs; for match, left index -> right text.
type Response = number | Record<number, string> | null;

function isMcqCorrect(question: McqQuestion, response: Response) {
  return typeof response === "number" && response === question.answer;
}

function matchResults(question: MatchQuestion, response: Response) {
  const chosen = response && typeof response === "object" ? response : {};
  return question.pairs.map((pair, index) => chosen[index] === pair.right);
}

export function PracticePlayer({
  mode = "practice",
  query = {},
  ids,
  revisionList = false,
  timerSeconds,
  title,
  description,
  startLabel = "Start practice",
  autoStart = false,
}: PracticePlayerProps) {
  const { recordAttempt } = useEnglish();
  const progress = useEnglishProgress();
  const [phase, setPhase] = useState<Phase>("idle");
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [responses, setResponses] = useState<Response[]>([]);
  const [current, setCurrent] = useState(0);
  const [remaining, setRemaining] = useState(timerSeconds ?? 0);
  const [fromStarterSet, setFromStarterSet] = useState(false);
  const startedAt = useRef(0);
  const saved = useRef(false);
  const timed = Boolean(timerSeconds);
  const showFeedback = mode !== "mock";

  const queryString = useMemo(() => {
    const params = new URLSearchParams({ mode });
    for (const [key, value] of Object.entries(query)) if (value !== undefined && value !== "") params.set(key, String(value));
    return params;
  }, [mode, query]);

  const start = useCallback(async () => {
    const list = revisionList ? progress?.reviseIds ?? [] : ids;
    if (revisionList && list && list.length === 0) {
      setPhase("empty");
      return;
    }
    setPhase("loading");
    const params = new URLSearchParams(queryString);
    if (list?.length) params.set("ids", list.slice(0, 200).join(","));
    try {
      const response = await fetch(`/api/english/practice?${params}`);
      if (!response.ok) throw new Error(String(response.status));
      const data = (await response.json()) as { questions: PracticeQuestion[]; fromStarterSet?: boolean };
      if (!data.questions.length) {
        setPhase("empty");
        return;
      }
      setQuestions(data.questions);
      setResponses(data.questions.map(() => null));
      setFromStarterSet(Boolean(data.fromStarterSet));
      setCurrent(0);
      setRemaining(timerSeconds ?? 0);
      startedAt.current = Date.now();
      saved.current = false;
      setPhase("playing");
    } catch {
      setPhase("error");
    }
  }, [ids, progress?.reviseIds, queryString, revisionList, timerSeconds]);

  // Auto-start once the revision list (if needed) is known.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (!autoStart || autoStarted.current) return;
    if (revisionList && !progress) return;
    autoStarted.current = true;
    void start();
  }, [autoStart, revisionList, progress, start]);

  const finish = useCallback(() => {
    setPhase("finished");
  }, []);

  // Countdown for timed tests.
  useEffect(() => {
    if (phase !== "playing" || !timed) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          finish();
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timed, finish]);

  const answers = useMemo<AttemptAnswer[]>(
    () =>
      questions.flatMap((question, index): AttemptAnswer[] => {
        const response = responses[index];
        if (question.type === "match") {
          if (!response) return [];
          return matchResults(question, response).map((correct, pairIndex) => ({
            entryId: question.pairs[pairIndex].entryId,
            type: "match",
            correct,
          }));
        }
        // Unanswered questions in a timed test count as wrong.
        if (response === null && !timed) return [];
        return [{ entryId: question.entryId, questionId: question.questionId, type: question.topic, correct: isMcqCorrect(question, response) }];
      }),
    [questions, responses, timed],
  );

  useEffect(() => {
    if (phase !== "finished" || saved.current) return;
    saved.current = true;
    const duration = Math.round((Date.now() - startedAt.current) / 1000);
    void recordAttempt(attemptMode[mode], answers, duration);
  }, [phase, answers, mode, recordAttempt]);

  function respond(value: Response) {
    setResponses((previous) => previous.map((item, index) => (index === current ? value : item)));
  }

  const header = (title || description) && (
    <div className="mb-4">
      {title && <h2 className={ui.h2}>{title}</h2>}
      {description && <p className={`mt-1 ${ui.muted}`}>{description}</p>}
    </div>
  );

  if (phase === "idle" || phase === "loading" || phase === "error" || phase === "empty") {
    return (
      <div className={ui.card}>
        {header}
        {phase === "empty" ? (
          <p className={ui.body}>
            {revisionList
              ? "Nothing to revise yet. Questions you get wrong will appear here."
              : "No questions match these settings yet. Try another topic or filter."}
          </p>
        ) : phase === "error" ? (
          <p className="text-sm text-rose-700 dark:text-rose-300">Could not load questions. Check your connection and try again.</p>
        ) : null}
        <button type="button" className={`${ui.primary} mt-4`} onClick={() => void start()} disabled={phase === "loading" || (revisionList && !progress)}>
          {phase === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
          {phase === "error" || phase === "empty" ? "Try again" : startLabel}
        </button>
        {timed && <p className={`mt-3 ${ui.small}`}>Time limit: {formatTime(timerSeconds ?? 0)}. Answers are shown at the end.</p>}
      </div>
    );
  }

  if (phase === "finished") {
    const correct = answers.filter((answer) => answer.correct).length;
    const total = answers.length;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    return (
      <div className={ui.card}>
        {header}
        <div className="flex flex-wrap items-center gap-4">
          <Trophy className="h-10 w-10 text-blue-600 dark:text-blue-300" />
          <div>
            <p className="text-2xl font-black text-slate-950 dark:text-white">
              {correct} / {total} correct
            </p>
            <p className={ui.muted}>
              {accuracy}% accuracy
              {timed ? ` · time used ${formatTime(Math.min(timerSeconds ?? 0, Math.round((Date.now() - startedAt.current) / 1000)))}` : ""}
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={ui.primary} onClick={() => void start()}>
            <RotateCcw className="h-4 w-4" /> {mode === "daily" ? "Play again" : "New set"}
          </button>
          {correct < total && (
            <Link href="/english/practice?mode=revision" className={ui.secondary}>
              Revise mistakes <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <ol className="mt-6 space-y-3">
          {questions.map((question, index) => (
            <ReviewItem key={question.id} question={question} response={responses[index]} number={index + 1} />
          ))}
        </ol>
      </div>
    );
  }

  const question = questions[current];
  const response = responses[current];
  const answered = question.type === "mcq" ? response !== null : response !== null && Object.keys(response as object).length === question.pairs.length;
  const last = current === questions.length - 1;

  return (
    <div className={ui.card}>
      {header}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className={ui.chip}>
          Question {current + 1} of {questions.length}
        </span>
        {timed && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold tabular-nums ${
              remaining <= 30 ? "bg-amber-500/15 text-amber-800 dark:text-amber-200" : "bg-blue-500/10 text-blue-700 dark:text-blue-200"
            }`}
            aria-live="polite"
          >
            <Clock className="h-4 w-4" /> {formatTime(remaining)}
          </span>
        )}
      </div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${((current + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      {question.type === "mcq" ? (
        <McqView question={question} response={response as number | null} onChoose={respond} showFeedback={showFeedback} />
      ) : (
        <MatchView key={question.id} question={question} response={response as Record<number, string> | null} onChange={respond} showFeedback={showFeedback} />
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <button type="button" className={ui.secondary} onClick={() => setCurrent((value) => Math.max(0, value - 1))} disabled={current === 0}>
          Previous
        </button>
        <div className="flex gap-2">
          {timed && !last && (
            <button type="button" className={ui.secondary} onClick={finish}>
              Submit test
            </button>
          )}
          <button
            type="button"
            className={ui.primary}
            onClick={() => (last ? finish() : setCurrent((value) => value + 1))}
            disabled={!answered && !timed}
          >
            {last ? "Finish" : "Next"} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      {fromStarterSet && <p className={`mt-4 ${ui.small}`}>Questions from the starter word set.</p>}
    </div>
  );
}

function McqView({
  question,
  response,
  onChoose,
  showFeedback,
}: {
  question: McqQuestion;
  response: number | null;
  onChoose: (value: number) => void;
  showFeedback: boolean;
}) {
  const locked = showFeedback && response !== null;
  return (
    <div>
      <p className={ui.muted}>{question.instruction}</p>
      <p className="mt-1 text-lg font-bold text-slate-950 dark:text-white">{question.prompt}</p>
      <div className="mt-4 grid gap-2">
        {question.options.map((option, index) => {
          const chosen = response === index;
          const state = !locked
            ? chosen
              ? "border-blue-500 bg-blue-500/10 text-blue-900 dark:text-blue-100"
              : "border-line text-slate-800 hover:border-blue-400 dark:text-gray-100"
            : index === question.answer
              ? ui.correct
              : chosen
                ? ui.wrong
                : "border-line text-slate-500 dark:text-gray-400";
          return (
            <button
              key={`${index}-${option}`}
              type="button"
              disabled={locked}
              onClick={() => onChoose(index)}
              className={`flex min-h-12 items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition ${state}`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="flex-1">{option}</span>
              {locked && index === question.answer && <CheckCircle2 className="h-5 w-5 shrink-0" />}
              {locked && chosen && index !== question.answer && <XCircle className="h-5 w-5 shrink-0" />}
            </button>
          );
        })}
      </div>
      {locked && question.explanation && (
        <p className="mt-4 rounded-lg border border-blue-500/20 bg-blue-500/5 p-3 text-sm leading-6 text-slate-700 dark:text-gray-200">
          {question.explanation}
        </p>
      )}
    </div>
  );
}

function MatchView({
  question,
  response,
  onChange,
  showFeedback,
}: {
  question: MatchQuestion;
  response: Record<number, string> | null;
  onChange: (value: Record<number, string>) => void;
  showFeedback: boolean;
}) {
  const [rights] = useState(() => shuffled(question.pairs.map((pair) => pair.right)));
  const [selected, setSelected] = useState<number | null>(null);
  const [draft, setDraft] = useState<Record<number, string>>(response ?? {});
  const checked = response !== null && Object.keys(response).length === question.pairs.length;
  const locked = showFeedback && checked;
  const used = new Set(Object.values(draft));
  const complete = Object.keys(draft).length === question.pairs.length;

  function chooseRight(text: string) {
    if (locked || selected === null) return;
    const next = Object.fromEntries(Object.entries(draft).filter(([, value]) => value !== text));
    next[selected] = text;
    setDraft(next);
    setSelected(null);
    if (!showFeedback && Object.keys(next).length === question.pairs.length) onChange(next);
  }

  return (
    <div>
      <p className={ui.muted}>{question.instruction}. Tap a word, then its meaning.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {question.pairs.map((pair, index) => {
            const correct = locked ? response?.[index] === pair.right : null;
            return (
              <button
                key={pair.entryId}
                type="button"
                disabled={locked}
                onClick={() => setSelected(index)}
                className={`w-full rounded-lg border px-3 py-2.5 text-left text-sm transition ${
                  correct === true
                    ? ui.correct
                    : correct === false
                      ? ui.wrong
                      : selected === index
                        ? "border-blue-500 bg-blue-500/10 text-blue-900 dark:text-blue-100"
                        : "border-line text-slate-800 hover:border-blue-400 dark:text-gray-100"
                }`}
              >
                <span className="font-semibold">{pair.left}</span>
                {draft[index] && <span lang="hi" className="mt-1 block text-xs opacity-80">→ {draft[index]}</span>}
                {correct === false && <span lang="hi" className="mt-1 block text-xs">Correct: {pair.right}</span>}
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          {rights.map((text) => (
            <button
              key={text}
              type="button"
              lang="hi"
              disabled={locked || selected === null}
              onClick={() => chooseRight(text)}
              className={`w-full rounded-lg border px-3 py-2.5 text-left text-sm transition disabled:cursor-default ${
                used.has(text) ? "border-purple-500/40 bg-purple-500/10 text-purple-900 dark:text-purple-100" : "border-line text-slate-800 dark:text-gray-100"
              } ${selected !== null && !locked ? "hover:border-blue-400" : ""}`}
            >
              {text}
            </button>
          ))}
        </div>
      </div>
      {showFeedback && !locked && (
        <button type="button" className={`${ui.secondary} mt-4`} disabled={!complete} onClick={() => onChange(draft)}>
          Check matches
        </button>
      )}
    </div>
  );
}

function ReviewItem({ question, response, number }: { question: PracticeQuestion; response: Response; number: number }) {
  if (question.type === "match") {
    const results = matchResults(question, response);
    return (
      <li className="rounded-lg border border-line p-3 text-sm">
        <p className="font-semibold text-slate-900 dark:text-white">
          {number}. {question.instruction}
        </p>
        <ul className="mt-2 space-y-1">
          {question.pairs.map((pair, index) => (
            <li key={pair.entryId} className={results[index] ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}>
              {pair.left} — <span lang="hi">{pair.right}</span>
            </li>
          ))}
        </ul>
      </li>
    );
  }
  const correct = isMcqCorrect(question, response);
  return (
    <li className={`rounded-lg border p-3 text-sm ${correct ? "border-emerald-500/40" : "border-rose-500/40"}`}>
      <p className="text-slate-500 dark:text-gray-400">
        {number}. {question.instruction}
      </p>
      <p className="font-semibold text-slate-900 dark:text-white">{question.prompt}</p>
      <p className={`mt-1 ${correct ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>
        {typeof response === "number" ? `Your answer: ${question.options[response]}` : "Not answered"}
        {!correct && ` · Correct: ${question.options[question.answer]}`}
      </p>
      {question.explanation && <p className="mt-1 text-slate-600 dark:text-gray-300">{question.explanation}</p>}
    </li>
  );
}
