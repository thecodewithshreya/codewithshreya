"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Eye, RotateCcw, Square, SquareCheck, XCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExplainWithAi } from "@/components/ai-help";
import { chapterLabel, formatRange, isCorrect, type PyqQuestion } from "@/lib/pyq-practice";
import {
  clearPyqAttempts,
  getPyqAttempts,
  getPyqResume,
  savePyqAttempt,
  savePyqResume,
  useProgress,
  type PyqAttempt,
} from "@/lib/progress";

type Filter = { year: string; marks: string; status: "all" | "new" | "wrong" };
export type PracticeResponse = number[] | string;
type Response = PracticeResponse;

const typeLabel = { mcq: "Single choice", msq: "Multiple select", nat: "Numerical answer" } as const;

export function PyqPracticePlayer({
  questions,
  title,
  href,
  showChapter = false,
}: {
  questions: PyqQuestion[];
  title: string;
  href: string;
  showChapter?: boolean;
}) {
  const attempts = useProgress(getPyqAttempts, {} as Record<string, PyqAttempt>);
  const [filter, setFilter] = useState<Filter>({ year: "all", marks: "all", status: "all" });
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState<Record<string, Response>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  // The status filter uses the results from when it was chosen, so answering a
  // question does not make it vanish from under the reader.
  const [statusSnapshot, setStatusSnapshot] = useState<Record<string, PyqAttempt>>({});

  const years = useMemo(
    () => [...new Set(questions.map((question) => question.year))].sort((a, b) => b - a),
    [questions],
  );
  const visible = questions.filter(
    (question) =>
      (filter.year === "all" || String(question.year) === filter.year) &&
      (filter.marks === "all" || String(question.marks) === filter.marks) &&
      (filter.status === "all" ||
        (filter.status === "new" ? !statusSnapshot[question.id] : statusSnapshot[question.id] === "wrong")),
  );
  const index = Math.min(current, Math.max(visible.length - 1, 0));
  const question = visible[index];
  const solved = questions.filter((item) => attempts[item.id] === "correct").length;
  const attempted = questions.filter((item) => attempts[item.id]).length;

  // Pick up where the reader left off on this page.
  useEffect(() => {
    const resume = getPyqResume();
    if (resume?.href === href && resume.position > 1) setCurrent(resume.position - 1);
  }, [href]);

  useEffect(() => {
    if (!questions.length) return;
    savePyqResume({ href, title, position: index + 1, total: visible.length });
  }, [href, title, index, visible.length, questions.length]);

  function updateFilter(next: Partial<Filter>) {
    setFilter((previous) => ({ ...previous, ...next }));
    setStatusSnapshot(getPyqAttempts());
    setCurrent(0);
  }

  function respond(value: Response) {
    if (!question || revealed[question.id]) return;
    setResponses((previous) => ({ ...previous, [question.id]: value }));
  }

  function check() {
    if (!question) return;
    const response = responses[question.id] ?? (question.type === "nat" ? "" : []);
    setRevealed((previous) => ({ ...previous, [question.id]: true }));
    savePyqAttempt(question.id, isCorrect(question, response) ? "correct" : "wrong");
  }

  function showAnswer() {
    if (!question) return;
    setRevealed((previous) => ({ ...previous, [question.id]: true }));
    if (!attempts[question.id]) savePyqAttempt(question.id, "wrong");
  }

  function retry() {
    if (!question) return;
    setRevealed((previous) => ({ ...previous, [question.id]: false }));
    setResponses((previous) => ({ ...previous, [question.id]: question.type === "nat" ? "" : [] }));
  }

  function resetProgress() {
    if (!window.confirm(`Clear your progress on all ${questions.length} questions in ${title}?`)) return;
    clearPyqAttempts(questions.map((item) => item.id));
    setResponses({});
    setRevealed({});
    setCurrent(0);
  }

  if (!questions.length) {
    return <div className="card p-6 text-gray-400">Questions for this chapter are being added. Check back soon.</div>;
  }

  return (
    <div className="grid gap-5">
      <div className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap">
          <FilterSelect
            label="Year"
            value={filter.year}
            onChange={(year) => updateFilter({ year })}
            options={[["all", "All years"], ...years.map((year) => [String(year), String(year)] as [string, string])]}
          />
          <FilterSelect
            label="Marks"
            value={filter.marks}
            onChange={(marks) => updateFilter({ marks })}
            options={[
              ["all", "All"],
              ["1", "1 mark"],
              ["2", "2 marks"],
            ]}
          />
          <FilterSelect
            label="Show"
            value={filter.status}
            onChange={(status) => updateFilter({ status: status as Filter["status"] })}
            options={[
              ["all", "All questions"],
              ["new", "Not attempted"],
              ["wrong", "Got wrong"],
            ]}
          />
        </div>
        <div className="flex items-center justify-between gap-3 text-sm text-gray-400 sm:justify-end">
          <span>
            <strong className="text-emerald-400">{solved}</strong> solved · {attempted} / {questions.length} attempted
          </span>
          {attempted ? (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold text-gray-400 transition hover:border-rose-400 hover:text-rose-400"
            >
              <RotateCcw size={13} /> Reset
            </button>
          ) : null}
        </div>
      </div>

      {question ? (
        <>
          <nav aria-label="Questions" className="flex flex-wrap gap-1.5">
            {visible.map((item, itemIndex) => {
              const status = attempts[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrent(itemIndex)}
                  aria-current={itemIndex === index ? "step" : undefined}
                  aria-label={`Question ${itemIndex + 1}${status ? `, ${status}` : ""}`}
                  className={`h-8 min-w-8 rounded-lg border px-2 text-xs font-semibold transition ${
                    itemIndex === index
                      ? "border-violet-500 bg-violet-600 !text-white"
                      : status === "correct"
                        ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                        : status === "wrong"
                          ? "border-rose-500/50 bg-rose-500/10 text-rose-400"
                          : "border-line text-gray-400 hover:border-violet-400"
                  }`}
                >
                  {itemIndex + 1}
                </button>
              );
            })}
          </nav>

          <QuestionCard
            key={question.id}
            question={question}
            number={index + 1}
            total={visible.length}
            showChapter={showChapter}
            response={responses[question.id]}
            revealed={Boolean(revealed[question.id])}
            onRespond={respond}
            onCheck={check}
            onShowAnswer={showAnswer}
            onRetry={retry}
          />

          <div className="flex justify-between gap-3">
            <button
              type="button"
              className="button-secondary"
              disabled={index === 0}
              onClick={() => setCurrent(index - 1)}
            >
              <ArrowLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="button-primary"
              disabled={index + 1 >= visible.length}
              onClick={() => setCurrent(index + 1)}
            >
              Next <ArrowRight size={16} />
            </button>
          </div>
        </>
      ) : (
        <div className="card p-6 text-gray-400">No questions match these filters.</div>
      )}
    </div>
  );
}

// Also used by components/practice-bank.tsx, which adds code and a link to the note.
export function QuestionCard({
  question,
  code,
  noteHref,
  explainWithAi = true,
  number,
  total,
  showChapter,
  response,
  revealed,
  onRespond,
  onCheck,
  onShowAnswer,
  onRetry,
}: {
  question: PyqQuestion;
  code?: string;
  noteHref?: string;
  explainWithAi?: boolean;
  number: number;
  total: number;
  showChapter: boolean;
  response: Response | undefined;
  revealed: boolean;
  onRespond: (value: Response) => void;
  onCheck: () => void;
  onShowAnswer: () => void;
  onRetry: () => void;
}) {
  const chosen = Array.isArray(response) ? response : [];
  const typed = typeof response === "string" ? response : "";
  const hasResponse = question.type === "nat" ? typed.trim() !== "" : chosen.length > 0;
  const correct = revealed && hasResponse && isCorrect(question, response ?? []);

  function toggle(optionIndex: number) {
    if (question.type === "mcq") return onRespond([optionIndex]);
    onRespond(chosen.includes(optionIndex) ? chosen.filter((value) => value !== optionIndex) : [...chosen, optionIndex]);
  }

  return (
    <section className="card p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-gray-400">
          Question {number} of {total}
        </span>
        <Badge>{question.paper}</Badge>
        <Badge>
          {question.marks} mark{question.marks === 1 ? "" : "s"}
        </Badge>
        <Badge>{typeLabel[question.type]}</Badge>
      </div>
      {showChapter ? <p className="eyebrow mt-4">{chapterLabel(question.chapter).split(" → ")[1]}</p> : null}

      <p className={`${showChapter ? "mt-2" : "mt-5"} whitespace-pre-wrap text-lg font-semibold leading-relaxed`}>
        {question.question}
      </p>
      {code ? (
        <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-ink p-4 font-mono text-sm leading-6 text-gray-200">
          <code>{code}</code>
        </pre>
      ) : null}

      {question.type === "nat" ? (
        <label className="mt-5 block text-sm font-semibold text-gray-400">
          Your answer
          <input
            type="text"
            inputMode="decimal"
            value={typed}
            disabled={revealed}
            onChange={(event) => onRespond(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && typed.trim()) onCheck();
            }}
            className="mt-2 block w-full max-w-xs rounded-xl border border-line bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:text-white"
          />
        </label>
      ) : (
        <div className="mt-5 grid gap-2" role={question.type === "mcq" ? "radiogroup" : "group"}>
          {question.type === "msq" ? <p className="text-xs text-gray-500">Select every correct option.</p> : null}
          {question.options.map((option, optionIndex) => {
            const isAnswer = question.answers.includes(optionIndex);
            const isChosen = chosen.includes(optionIndex);
            const tone = !revealed
              ? isChosen
                ? "border-violet-500 bg-violet-500/10 text-gray-200"
                : "border-line bg-panel/60 text-gray-300 hover:border-violet-500/50"
              : isAnswer
                ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-300"
                : isChosen
                  ? "border-rose-500/60 bg-rose-500/10 text-rose-300"
                  : "border-line bg-panel/40 text-gray-500";
            const Icon = revealed
              ? isAnswer
                ? CheckCircle2
                : isChosen
                  ? XCircle
                  : question.type === "msq"
                    ? Square
                    : Circle
              : question.type === "msq"
                ? isChosen
                  ? SquareCheck
                  : Square
                : isChosen
                  ? CheckCircle2
                  : Circle;

            return (
              <button
                key={`${optionIndex}-${option}`}
                type="button"
                role={question.type === "mcq" ? "radio" : "checkbox"}
                aria-checked={isChosen}
                onClick={() => toggle(optionIndex)}
                disabled={revealed}
                className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${tone}`}
              >
                <span className="mt-0.5 font-semibold">{String.fromCharCode(65 + optionIndex)}.</span>
                <span className="flex-1 whitespace-pre-wrap">{option}</span>
                <Icon size={17} className="mt-0.5 shrink-0" />
              </button>
            );
          })}
        </div>
      )}

      {revealed ? (
        <div role="status" className="mt-5 rounded-xl border border-line bg-white/[0.03] p-4 text-sm leading-6">
          <p className={`font-semibold ${!hasResponse ? "text-violet-300" : correct ? "text-emerald-400" : "text-rose-400"}`}>
            {!hasResponse ? "Answer" : correct ? "Correct!" : "Not quite."}{" "}
            <span className="font-normal text-gray-300">
              {question.type === "nat" && question.range
                ? `The answer is ${formatRange(question.range)}.`
                : `The answer is ${question.answers.map((answer) => String.fromCharCode(65 + answer)).join(", ")}.`}
            </span>
          </p>
          {question.explanation ? (
            <>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-gray-500">Solution</p>
              <p className="mt-1 whitespace-pre-wrap text-gray-400">{question.explanation}</p>
            </>
          ) : null}
          {noteHref ? (
            <Link href={noteHref} className="mt-3 inline-block font-medium text-violet-300 hover:underline">
              Read the note on this topic
            </Link>
          ) : null}
          {explainWithAi ? (
            <ExplainWithAi
              wrong={hasResponse && !correct}
              payload={{
                question: question.question,
                options: question.options,
                correct: answerText(question),
                chosen: hasResponse ? responseText(question, response ?? []) : "",
                explanation: question.explanation,
                source: `${question.paper}, ${question.marks} mark${question.marks === 1 ? "" : "s"}`,
              }}
            />
          ) : null}
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {revealed ? (
          <button type="button" className="button-secondary" onClick={onRetry}>
            <RotateCcw size={16} /> Try again
          </button>
        ) : (
          <>
            <button type="button" className="button-primary" disabled={!hasResponse} onClick={onCheck}>
              Check answer
            </button>
            <button type="button" className="button-secondary" onClick={onShowAnswer}>
              <Eye size={16} /> Show solution
            </button>
          </>
        )}
      </div>
    </section>
  );
}

const letter = (index: number) => String.fromCharCode(65 + index);

function answerText(question: PyqQuestion) {
  if (question.type === "nat") return question.range ? formatRange(question.range) : "";
  return question.answers.map((answer) => `${letter(answer)}. ${question.options[answer]}`).join("; ");
}

function responseText(question: PyqQuestion, response: Response) {
  if (typeof response === "string") return response.trim();
  return response.map((index) => `${letter(index)}. ${question.options[index]}`).join("; ");
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-line px-2 py-0.5 font-medium text-gray-400">{children}</span>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1 text-xs font-semibold text-gray-500">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-slate-950 outline-none focus:border-violet-400 dark:bg-[#111827] dark:text-white"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
