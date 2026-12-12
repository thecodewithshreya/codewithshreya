"use client";

import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BookmarkButton } from "@/components/english/bookmark-button";
import { useEnglish } from "@/components/english/english-provider";
import type { VocabEntry } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

// Flip cards: the word on the front, Hindi meaning, pronunciation, English
// meaning and example on the back. "I knew it" / "Still learning" are saved as
// a flashcards attempt so missed words join the revision list.

function front(entry: VocabEntry) {
  if (entry.kind === "one_word") return { label: "One word for", text: entry.definition };
  if (entry.kind === "spelling") return { label: "Spell the word meaning", text: `${entry.definition} (${entry.hindi})` };
  return { label: entry.kind === "idiom" ? "Idiom" : entry.partOfSpeech || "Word", text: entry.headword };
}

export function FlashcardDeck({ entries, title = "Flashcards" }: { entries: VocabEntry[]; title?: string }) {
  const { recordAttempt } = useEnglish();
  const [order, setOrder] = useState(entries);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setOrder(entries);
    setIndex(0);
    setFlipped(false);
    setResults({});
    setSaved(false);
  }, [entries]);

  const done = Object.keys(results).length === order.length && order.length > 0;

  useEffect(() => {
    if (!done || saved) return;
    setSaved(true);
    void recordAttempt(
      "flashcards",
      order.map((entry) => ({ entryId: entry.id, type: "flashcard", correct: results[entry.id] })),
    );
  }, [done, saved, order, results, recordAttempt]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === " " || event.key === "Enter") {
        if (target?.closest("[data-flashcards]")) {
          event.preventDefault();
          setFlipped((value) => !value);
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (order.length === 0) return <p className={ui.muted}>No cards to show.</p>;

  const entry = order[Math.min(index, order.length - 1)];
  const face = front(entry);

  function mark(known: boolean) {
    setResults((current) => ({ ...current, [entry.id]: known }));
    setFlipped(false);
    setIndex((value) => Math.min(order.length - 1, value + 1));
  }

  function reshuffle() {
    const copy = [...order];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrder(copy);
    setIndex(0);
    setFlipped(false);
    setResults({});
    setSaved(false);
  }

  if (done) {
    const known = Object.values(results).filter(Boolean).length;
    return (
      <div className={ui.card} data-flashcards>
        <h3 className={ui.h3}>{title}: finished</h3>
        <p className={`mt-2 ${ui.body}`}>
          You knew {known} of {order.length}. Words marked “still learning” are added to your revision list.
        </p>
        <button type="button" className={`${ui.primary} mt-4`} onClick={reshuffle}>
          <RotateCcw className="h-4 w-4" /> Go again
        </button>
      </div>
    );
  }

  return (
    <div data-flashcards className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className={ui.small}>
          {title} · card {index + 1} of {order.length} · {Object.keys(results).length} marked
        </p>
        <button type="button" onClick={reshuffle} className={`${ui.secondary} !px-3 !py-1.5 text-xs`}>
          <Shuffle className="h-3.5 w-3.5" /> Shuffle
        </button>
      </div>
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        aria-label={flipped ? "Show the front of the card" : "Show the answer"}
        className="block w-full [perspective:1200px]"
      >
        <div
          className={`relative min-h-[16rem] w-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-50 to-white p-6 text-center [backface-visibility:hidden] dark:from-blue-500/10 dark:to-purple-500/5">
            <span className={ui.eyebrow}>{face.label}</span>
            <span className="mt-3 text-2xl font-black text-slate-950 dark:text-white sm:text-3xl">{face.text}</span>
            <span className={`mt-4 ${ui.small}`}>Tap to flip</span>
          </div>
          <div className="absolute inset-0 flex flex-col justify-center gap-2 overflow-auto rounded-2xl border border-purple-500/30 bg-white p-5 text-left [backface-visibility:hidden] [transform:rotateY(180deg)] dark:bg-[#0f172a]">
            <p className="text-xl font-black text-slate-950 dark:text-white">{entry.headword}</p>
            <p lang="hi" className="text-lg font-semibold text-blue-700 dark:text-blue-200">
              {entry.hindi}
              {entry.transliteration && <span className="ml-2 text-sm font-normal text-slate-500 dark:text-gray-400">({entry.transliteration})</span>}
            </p>
            {entry.kind !== "one_word" && <p className={ui.body}>{entry.definition}</p>}
            {entry.literal && <p className={ui.small}>Literal: <span lang="hi">{entry.literal}</span></p>}
            {entry.synonyms.length > 0 && <p className={ui.small}>Synonyms: {entry.synonyms.join(", ")}</p>}
            {entry.antonyms.length > 0 && <p className={ui.small}>Antonyms: {entry.antonyms.join(", ")}</p>}
            {entry.example && <p className="text-sm italic text-slate-600 dark:text-gray-300">“{entry.example}”</p>}
            {entry.exampleHindi && <p lang="hi" className="text-sm text-slate-600 dark:text-gray-300">{entry.exampleHindi}</p>}
          </div>
        </div>
      </button>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button type="button" className={`${ui.secondary} !px-3`} onClick={() => { setIndex((value) => Math.max(0, value - 1)); setFlipped(false); }} disabled={index === 0} aria-label="Previous card">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" className={`${ui.secondary} !px-3`} onClick={() => { setIndex((value) => Math.min(order.length - 1, value + 1)); setFlipped(false); }} disabled={index === order.length - 1} aria-label="Next card">
            <ArrowRight className="h-4 w-4" />
          </button>
          <BookmarkButton entryId={entry.id} label={entry.headword} compact />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => mark(false)} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-500/10 dark:text-rose-300">
            <X className="h-4 w-4" /> Still learning
          </button>
          <button type="button" onClick={() => mark(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 px-3 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/10 dark:text-emerald-300">
            <Check className="h-4 w-4" /> I knew it
          </button>
        </div>
      </div>
    </div>
  );
}
