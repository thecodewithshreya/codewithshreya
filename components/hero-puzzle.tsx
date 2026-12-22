"use client";

import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { useState } from "react";
import { heroPuzzles } from "@/lib/hero-puzzles";

export function HeroPuzzle() {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const puzzle = heroPuzzles[index];
  const correct = chosen === puzzle.answer;

  function next() {
    setIndex((index + 1) % heroPuzzles.length);
    setChosen(null);
  }

  return (
    <section aria-label="Try a question" className="card min-w-0 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-violet-300">{puzzle.subject}</span>
        <span className="text-gray-500">
          {index + 1} of {heroPuzzles.length}
        </span>
      </div>

      <h2 className="mt-3 text-lg font-semibold leading-7 text-white">{puzzle.question}</h2>
      {puzzle.code ? (
        <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-ink p-4 font-mono text-sm leading-6 text-gray-200">
          <code>{puzzle.code}</code>
        </pre>
      ) : null}

      <div className="mt-4 grid grid-cols-2 gap-2">
        {puzzle.options.map((option) => {
          const isAnswer = chosen !== null && option === puzzle.answer;
          const isWrong = chosen === option && !correct;
          const state = isAnswer
            ? "border-emerald-500 bg-emerald-500/10"
            : isWrong
              ? "border-rose-500 bg-rose-500/10"
              : chosen === null
                ? "border-line hover:border-violet-500/60"
                : "border-line opacity-60";
          return (
            <button
              key={option}
              type="button"
              disabled={chosen !== null}
              onClick={() => setChosen(option)}
              className={`flex items-center justify-between rounded-md border px-4 py-2.5 text-left font-mono text-sm text-gray-200 transition-colors ${state}`}
            >
              {option}
              {isAnswer ? <Check size={16} aria-label="Correct answer" className="text-emerald-500" /> : null}
              {isWrong ? <X size={16} aria-label="Your answer, wrong" className="text-rose-500" /> : null}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {chosen !== null ? (
          <p className="mt-4 text-sm leading-6 text-gray-300">
            <strong className="font-semibold text-white">{correct ? "Correct." : `The answer is ${puzzle.answer}.`}</strong>{" "}
            {puzzle.why}
          </p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm font-medium">
        {chosen !== null ? (
          <Link href={`/blog/${puzzle.noteSlug}`} className="text-violet-300 hover:underline">
            Read the full explanation
          </Link>
        ) : (
          <span className="font-normal text-gray-500">Pick an answer</span>
        )}
        <button type="button" onClick={next} className="inline-flex items-center gap-1.5 text-violet-300 hover:underline">
          {chosen !== null ? "Next question" : "Skip"} <ArrowRight size={15} aria-hidden />
        </button>
      </div>
    </section>
  );
}
