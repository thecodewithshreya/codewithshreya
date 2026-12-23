"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { QuestionCard, type PracticeResponse } from "@/components/pyq-practice-player";
import { practiceKinds, practiceQuestions, toCardQuestion, type PracticeKind } from "@/lib/practice-questions";
import { getPyqAttempts, savePyqAttempt, useProgress, type PyqAttempt } from "@/lib/progress";
import { isCorrect } from "@/lib/pyq-practice";

const allSubjects = "All subjects";
const subjects = [allSubjects, ...new Set(practiceQuestions.map((item) => item.subject))];

// Practice by question type (/practice). Results are kept in the browser with the PYQ attempts.
export function PracticeBank() {
  const attempts = useProgress(getPyqAttempts, {} as Record<string, PyqAttempt>);
  const [kind, setKind] = useState<PracticeKind>("mcq");
  const [subject, setSubject] = useState(allSubjects);
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState<Record<string, PracticeResponse>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  // /practice#msq opens that type directly.
  useEffect(() => {
    const wanted = practiceKinds.find((item) => `#${item.kind}` === window.location.hash);
    if (wanted) setKind(wanted.kind);
  }, []);

  const inSubject = practiceQuestions.filter((item) => subject === allSubjects || item.subject === subject);
  const visible = inSubject.filter((item) => item.kind === kind);
  const item = visible[current];
  const question = item ? toCardQuestion(item) : null;
  const empty = question?.type === "nat" ? "" : [];
  const solved = visible.filter((entry) => attempts[entry.id] === "correct").length;

  function choose(nextKind: PracticeKind, nextSubject: string) {
    setKind(nextKind);
    setSubject(nextSubject);
    setCurrent(0);
    window.history.replaceState(null, "", `#${nextKind}`);
  }

  function reveal(attempt: PyqAttempt) {
    if (!question) return;
    setRevealed((previous) => ({ ...previous, [question.id]: true }));
    savePyqAttempt(question.id, attempt);
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      <div role="group" aria-label="Question type" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {practiceKinds.map(({ kind: value, label }) => {
          const active = value === kind;
          const count = inSubject.filter((entry) => entry.kind === value).length;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={active}
              onClick={() => choose(value, subject)}
              className={`rounded-lg border p-4 text-left transition-colors ${
                active ? "border-violet-500 bg-violet-500/10" : "border-line bg-panel hover:border-violet-500/60"
              }`}
            >
              <span className="block text-sm font-semibold leading-5 text-white">{label}</span>
              <span className="mt-1 block text-sm text-gray-500">
                {count} {count === 1 ? "question" : "questions"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <label className="grid gap-1 text-sm text-gray-400">
          Subject
          <select
            value={subject}
            onChange={(event) => choose(kind, event.target.value)}
            className="rounded-md border border-line bg-panel px-3 py-2 text-sm text-gray-200"
          >
            {subjects.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <p className="text-sm text-gray-400">
          {solved} of {visible.length} solved
        </p>
      </div>

      <p className="text-sm text-gray-400">{practiceKinds.find((entry) => entry.kind === kind)?.hint}</p>

      {question && item ? (
        <>
          <nav aria-label="Questions" className="flex flex-wrap gap-1.5">
            {visible.map((entry, index) => {
              const status = attempts[entry.id];
              const tone =
                index === current
                  ? "border-violet-500 bg-violet-600 !text-white"
                  : status === "correct"
                    ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : status === "wrong"
                      ? "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-400"
                      : "border-line text-gray-400 hover:border-violet-500/60";
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-current={index === current ? "step" : undefined}
                  aria-label={`Question ${index + 1}${status ? `, ${status}` : ""}`}
                  className={`h-8 min-w-8 rounded-md border px-2 text-xs font-semibold transition-colors ${tone}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </nav>

          <QuestionCard
            key={question.id}
            question={question}
            code={item.code}
            noteHref={item.noteSlug ? `/blog/${item.noteSlug}` : undefined}
            explainWithAi={false}
            number={current + 1}
            total={visible.length}
            showChapter={false}
            response={responses[question.id]}
            revealed={Boolean(revealed[question.id])}
            onRespond={(value) => setResponses((previous) => ({ ...previous, [question.id]: value }))}
            onCheck={() => reveal(isCorrect(question, responses[question.id] ?? empty) ? "correct" : "wrong")}
            onShowAnswer={() => reveal(attempts[question.id] ?? "wrong")}
            onRetry={() => {
              setRevealed((previous) => ({ ...previous, [question.id]: false }));
              setResponses((previous) => ({ ...previous, [question.id]: empty }));
            }}
          />

          <div className="flex justify-between gap-3">
            <button
              type="button"
              className="button-secondary disabled:opacity-50"
              disabled={current === 0}
              onClick={() => setCurrent(current - 1)}
            >
              <ArrowLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="button-primary disabled:opacity-50"
              disabled={current + 1 >= visible.length}
              onClick={() => setCurrent(current + 1)}
            >
              Next <ArrowRight size={16} />
            </button>
          </div>
        </>
      ) : (
        <p className="card p-6 text-gray-400">
          There are no questions of this type for {subject} yet. Choose another type or subject.
        </p>
      )}
    </div>
  );
}
