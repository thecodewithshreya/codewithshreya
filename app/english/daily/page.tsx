import type { Metadata } from "next";
import Link from "next/link";
import { BookmarkButton } from "@/components/english/bookmark-button";
import { FlashcardDeck } from "@/components/english/flashcard-deck";
import { PracticePlayer } from "@/components/english/practice-player";
import { getEntryPool } from "@/lib/english/content";
import { wordsOfTheDay } from "@/lib/english/practice";
import { indiaDate } from "@/lib/english/progress";
import { ui } from "@/lib/english/ui";

export const metadata: Metadata = {
  title: "Daily English Vocabulary with Hindi Meanings",
  description: "Five new exam words every day with Hindi meanings and examples, and a daily vocabulary challenge.",
  alternates: { canonical: "/english/daily" },
};

export const dynamic = "force-dynamic";

export default async function DailyPage() {
  const day = indiaDate(new Date());
  const { entries } = await getEntryPool({ kind: "word" });
  const words = wordsOfTheDay(entries, day, 5);
  const dateLabel = new Intl.DateTimeFormat("en-IN", { dateStyle: "full", timeZone: "Asia/Kolkata" }).format(new Date());

  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <p className={ui.eyebrow}>{dateLabel}</p>
        <h1 className={`mt-2 ${ui.h1}`}>Daily vocabulary</h1>
        <p className={`mt-3 ${ui.body}`}>Five words for today, then the daily challenge: ten mixed questions, the same for everyone today.</p>
      </header>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {words.map((entry, index) => (
          <article key={entry.id} className="card space-y-2 p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className={ui.small}>
                  Word {index + 1} · {entry.partOfSpeech}
                </p>
                <h2 className="text-xl font-black text-slate-950 dark:text-white">
                  <Link href={`/english/word/${entry.id}`} className="hover:underline">
                    {entry.headword}
                  </Link>
                </h2>
                <p lang="hi" className="font-semibold text-blue-700 dark:text-blue-300">
                  {entry.hindi} {entry.transliteration && <span className="text-sm font-normal text-slate-500 dark:text-gray-400">({entry.transliteration})</span>}
                </p>
              </div>
              <BookmarkButton entryId={entry.id} label={entry.headword} compact />
            </div>
            <p className={ui.body}>{entry.definition}</p>
            {entry.synonyms.length > 0 && <p className={ui.small}>Synonyms: {entry.synonyms.join(", ")}</p>}
            {entry.antonyms.length > 0 && <p className={ui.small}>Antonyms: {entry.antonyms.join(", ")}</p>}
            {entry.example && <p className="text-sm italic text-slate-700 dark:text-gray-200">“{entry.example}”</p>}
            {entry.exampleHindi && (
              <p lang="hi" className="text-sm text-slate-600 dark:text-gray-300">
                {entry.exampleHindi}
              </p>
            )}
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className={ui.h2}>Revise today&apos;s words</h2>
        <FlashcardDeck entries={words} title="Today's words" />
      </section>

      <PracticePlayer mode="daily" title="Daily challenge" description="Ten questions across all topics. Your score counts towards today's target and streak." startLabel="Start today's challenge" />
    </div>
  );
}
