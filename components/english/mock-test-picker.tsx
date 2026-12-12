"use client";

import { Clock, ListChecks } from "lucide-react";
import { useState } from "react";
import { PracticePlayer } from "@/components/english/practice-player";
import type { ExamCategory } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

type MockTest = { id: string; name: string; questions: number; minutes: number; topic: string; note: string };

const tests: MockTest[] = [
  { id: "quick", name: "Quick test", questions: 10, minutes: 5, topic: "mixed", note: "All topics, short and sharp." },
  { id: "standard", name: "Standard vocabulary test", questions: 25, minutes: 15, topic: "mixed", note: "The vocabulary part of a typical SSC or Railway English section." },
  { id: "full", name: "Full vocabulary test", questions: 50, minutes: 30, topic: "mixed", note: "Long practice under time pressure." },
  { id: "syn-ant", name: "Synonyms & antonyms", questions: 20, minutes: 10, topic: "synonym,antonym", note: "The most common vocabulary questions." },
  { id: "idiom-ows", name: "Idioms & one word", questions: 20, minutes: 12, topic: "idiom,one_word", note: "Phrases and substitutions." },
  { id: "spelling", name: "Spelling test", questions: 15, minutes: 6, topic: "spelling", note: "Pick the correct spelling." },
];

export function MockTestPicker({ categories }: { categories: ExamCategory[] }) {
  const [active, setActive] = useState<MockTest | null>(null);
  const [category, setCategory] = useState("");
  const [round, setRound] = useState(0);

  if (active) {
    return (
      <div className="space-y-3">
        <button type="button" onClick={() => setActive(null)} className={`text-sm ${ui.link}`}>
          ← All mock tests
        </button>
        <PracticePlayer
          key={`${active.id}-${category}-${round}`}
          mode="mock"
          query={{ topic: active.topic, count: active.questions, category }}
          timerSeconds={active.minutes * 60}
          title={active.name}
          description={`${active.questions} questions · ${active.minutes} minutes${category ? ` · ${categories.find((item) => item.slug === category)?.name}` : ""}. Answers are shown when you finish.`}
          startLabel="Start the timer"
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <label className="block max-w-xs text-xs font-semibold text-slate-600 dark:text-gray-300">
        Exam focus
        <select value={category} onChange={(event) => setCategory(event.target.value)} className={`mt-1 ${ui.select}`}>
          <option value="">All exams</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tests.map((test) => (
          <button
            key={test.id}
            type="button"
            onClick={() => {
              setActive(test);
              setRound((value) => value + 1);
            }}
            className="card card-hover p-5 text-left"
          >
            <span className="block font-bold text-slate-950 dark:text-white">{test.name}</span>
            <span className={`mt-1 block ${ui.small}`}>{test.note}</span>
            <span className="mt-4 flex gap-3 text-sm text-slate-700 dark:text-gray-200">
              <span className="inline-flex items-center gap-1">
                <ListChecks className="h-4 w-4 text-blue-600 dark:text-blue-300" /> {test.questions} Q
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-4 w-4 text-blue-600 dark:text-blue-300" /> {test.minutes} min
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
