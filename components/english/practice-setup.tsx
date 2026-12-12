"use client";

import { Layers, ListChecks, Puzzle, RotateCcw, Shuffle } from "lucide-react";
import { useEffect, useState } from "react";
import { FlashcardDeck } from "@/components/english/flashcard-deck";
import { PracticePlayer } from "@/components/english/practice-player";
import { difficulties, difficultyLabel, practiceTopicLabel, practiceTopics, type ExamCategory, type VocabEntry } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

type Mode = "mcq" | "match" | "flashcards" | "revision";

const modes: { id: Mode; label: string; icon: typeof ListChecks }[] = [
  { id: "mcq", label: "MCQ & fill in the blanks", icon: ListChecks },
  { id: "match", label: "Match the following", icon: Puzzle },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "revision", label: "Revise mistakes", icon: RotateCcw },
];

const kindForTopic: Record<string, string> = { idiom: "idiom", one_word: "one_word", spelling: "spelling" };

export function PracticeSetup({ categories, initialMode, initialTopic }: { categories: ExamCategory[]; initialMode: Mode; initialTopic: string }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [topic, setTopic] = useState(initialTopic);
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState("");
  const [count, setCount] = useState(10);
  const [round, setRound] = useState(0);
  const [cards, setCards] = useState<VocabEntry[] | null>(null);

  const settingsKey = `${mode}-${topic}-${difficulty}-${category}-${count}-${round}`;

  useEffect(() => {
    if (mode !== "flashcards") return;
    setCards(null);
    const params = new URLSearchParams({ pageSize: "100" });
    const kind = kindForTopic[topic] ?? (topic === "mixed" ? "" : "word");
    if (kind) params.set("kind", kind);
    if (difficulty) params.set("difficulty", difficulty);
    if (category) params.set("category", category);
    fetch(`/api/english/entries?${params}`)
      .then((response) => response.json())
      .then((data: { entries: VocabEntry[] }) => {
        const copy = [...data.entries];
        for (let i = copy.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        setCards(copy.slice(0, 20));
      })
      .catch(() => setCards([]));
  }, [mode, topic, difficulty, category, round]);

  function randomTest() {
    setMode("mcq");
    setTopic("mixed");
    setDifficulty("");
    setCategory("");
    setCount(20);
    setRound((value) => value + 1);
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Practice type">
        {modes.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
              mode === id ? "border-blue-600 bg-blue-600 !text-white" : "border-line text-slate-700 hover:border-blue-400 dark:text-gray-200"
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {mode !== "revision" && (
        <div className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <label className="text-xs font-semibold text-slate-600 dark:text-gray-300">
            Topic
            <select value={topic} onChange={(event) => setTopic(event.target.value)} className={`mt-1 ${ui.select}`}>
              <option value="mixed">Mixed (all topics)</option>
              {practiceTopics.map((item) => (
                <option key={item} value={item}>
                  {practiceTopicLabel[item]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-600 dark:text-gray-300">
            Level
            <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} className={`mt-1 ${ui.select}`}>
              <option value="">All</option>
              {difficulties.map((level) => (
                <option key={level} value={level}>
                  {difficultyLabel[level]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-600 dark:text-gray-300">
            Exam
            <select value={category} onChange={(event) => setCategory(event.target.value)} className={`mt-1 ${ui.select}`}>
              <option value="">All</option>
              {categories.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          {mode === "mcq" ? (
            <label className="text-xs font-semibold text-slate-600 dark:text-gray-300">
              Questions
              <select value={count} onChange={(event) => setCount(Number(event.target.value))} className={`mt-1 ${ui.select}`}>
                {[5, 10, 20, 30].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <span />
          )}
          <button type="button" onClick={randomTest} className={`${ui.secondary} self-end`}>
            <Shuffle className="h-4 w-4" /> Random test
          </button>
        </div>
      )}

      {mode === "mcq" && (
        <PracticePlayer
          key={settingsKey}
          query={{ topic, difficulty, category, count, kind: kindForTopic[topic] }}
          title={topic === "mixed" ? "Mixed practice" : practiceTopicLabel[topic as keyof typeof practiceTopicLabel]}
          autoStart={round > 0}
        />
      )}
      {mode === "match" && (
        <PracticePlayer
          key={settingsKey}
          mode="match"
          query={{ difficulty, category, count: 15, kind: kindForTopic[topic] ?? (topic === "mixed" ? undefined : "word") }}
          title="Match the following"
          description="Three rounds of five words each: match each word with its Hindi meaning."
        />
      )}
      {mode === "flashcards" &&
        (cards === null ? <p className={ui.muted}>Loading cards…</p> : <FlashcardDeck key={settingsKey} entries={cards} title="Practice cards" />)}
      {mode === "revision" && (
        <PracticePlayer
          key={settingsKey}
          mode="revision"
          revisionList
          query={{ count: 20 }}
          title="Revise your mistakes"
          description="Questions on words you answered wrongly or marked “still learning”."
          startLabel="Start revision"
        />
      )}
    </div>
  );
}
