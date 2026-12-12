"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Check, RotateCcw, Shuffle, Undo2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ExplainWithAi } from "@/components/ai-help";
import type { QuizQuestion } from "@/lib/quiz-format";

const swipeDistance = 110;

function shuffled<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

// Swipe practice: right when you knew it, left to see the card again later.
export function Flashcards({ slug, items }: { slug: string; items: QuizQuestion[] }) {
  const all = items.map((_, index) => index);
  const [queue, setQueue] = useState<number[]>(all);
  const [known, setKnown] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [history, setHistory] = useState<{ queue: number[]; known: number }[]>([]);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-12, 12]);
  const knowOpacity = useTransform(x, [20, swipeDistance], [0, 1]);
  const againOpacity = useTransform(x, [-swipeDistance, -20], [1, 0]);

  const current = queue[0];
  const item = current === undefined ? null : items[current];

  function decide(knewIt: boolean) {
    if (current === undefined) return;

    const finish = () => {
      setHistory((previous) => [...previous.slice(-20), { queue, known }]);
      setQueue((previous) => (knewIt ? previous.slice(1) : [...previous.slice(1), previous[0]]));
      if (knewIt) setKnown((value) => value + 1);
      setFlipped(false);
      x.set(0);
    };

    if (reduceMotion) return finish();
    void animate(x, knewIt ? 520 : -520, { duration: 0.22 }).then(finish);
  }

  function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((previous) => previous.slice(0, -1));
    setQueue(last.queue);
    setKnown(last.known);
    setFlipped(false);
    x.set(0);
  }

  function restart(shuffle: boolean) {
    setQueue(shuffle ? shuffled(all) : all);
    setKnown(0);
    setHistory([]);
    setFlipped(false);
    x.set(0);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, button, a")) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        setFlipped((value) => !value);
      } else if (event.key === "ArrowRight") decide(true);
      else if (event.key === "ArrowLeft") decide(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!item) {
    return (
      <div className="card p-8 text-center">
        <p className="text-4xl">🎉</p>
        <h2 className="mt-3 text-2xl font-black">Deck complete</h2>
        <p className="mt-2 text-gray-400">You went through all {items.length} cards.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className="button-primary" onClick={() => restart(true)}>
            <Shuffle size={16} /> Shuffle and go again
          </button>
          <Link href={`/quizzes/${slug}`} className="button-secondary">
            Take the quiz
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-3 text-sm text-gray-400">
        <span>
          <strong className="text-emerald-400">{known}</strong> known · {queue.length} left
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={undo}
            disabled={!history.length}
            aria-label="Undo last card"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line transition hover:border-violet-400 disabled:opacity-40"
          >
            <Undo2 size={15} />
          </button>
          <button
            type="button"
            onClick={() => restart(true)}
            aria-label="Shuffle and restart"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line transition hover:border-violet-400"
          >
            <Shuffle size={15} />
          </button>
        </div>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={items.length}
        aria-valuenow={known}
      >
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(known / items.length) * 100}%` }} />
      </div>

      <div className="relative">
        <motion.div
          key={`${current}-${queue.length}`}
          drag="x"
          dragMomentum={false}
          style={{ x, rotate }}
          onDragEnd={(_, info) => {
            if (info.offset.x > swipeDistance) decide(true);
            else if (info.offset.x < -swipeDistance) decide(false);
            else void animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
          }}
          className="card relative min-h-[22rem] cursor-grab touch-pan-y select-none p-6 active:cursor-grabbing sm:p-8"
        >
          <motion.span
            style={{ opacity: knowOpacity }}
            className="pointer-events-none absolute right-5 top-5 rounded-lg border-2 border-emerald-500 px-2 py-0.5 text-sm font-black uppercase text-emerald-400"
          >
            Knew it
          </motion.span>
          <motion.span
            style={{ opacity: againOpacity }}
            className="pointer-events-none absolute left-5 top-5 rounded-lg border-2 border-rose-500 px-2 py-0.5 text-sm font-black uppercase text-rose-400"
          >
            Again
          </motion.span>

          {item.source ? <p className="eyebrow mt-6">{item.source}</p> : null}
          <h2 className={`${item.source ? "mt-2" : "mt-6"} text-lg font-semibold leading-snug sm:text-xl`}>{item.question}</h2>

          {!flipped ? (
            <>
              <ol className="mt-4 grid gap-1.5 text-sm text-gray-400">
                {item.options.map((option, index) => (
                  <li key={`${index}-${option}`}>
                    <span className="font-semibold">{String.fromCharCode(65 + index)}.</span> {option}
                  </li>
                ))}
              </ol>
              <button type="button" className="button-secondary mt-6 w-full" onClick={() => setFlipped(true)}>
                Show answer
              </button>
              <p className="mt-3 text-center text-xs text-gray-500">
                Think of your answer first. Tap to reveal, then swipe.
              </p>
            </>
          ) : (
            <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm leading-6">
              <p className="font-semibold text-emerald-400">
                {String.fromCharCode(65 + item.answer)}. {item.options[item.answer]}
              </p>
              {item.explanation ? <p className="mt-1 text-gray-400">{item.explanation}</p> : null}
              <ExplainWithAi
                wrong={false}
                payload={{
                  question: item.question,
                  options: item.options,
                  correct: item.options[item.answer],
                  chosen: "",
                  explanation: item.explanation,
                  source: item.source,
                }}
              />
            </div>
          )}
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => decide(false)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/50 py-3 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/10"
        >
          <X size={17} /> Again
        </button>
        <button
          type="button"
          onClick={() => decide(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/50 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-500/10"
        >
          <Check size={17} /> Knew it
        </button>
      </div>
      <p className="hidden text-center text-xs text-gray-500 sm:block">
        Keyboard: Space flips the card, → knew it, ← again.{" "}
        <button type="button" onClick={() => restart(false)} className="inline-flex items-center gap-1 underline">
          <RotateCcw size={11} /> Restart in order
        </button>
      </p>
    </div>
  );
}
