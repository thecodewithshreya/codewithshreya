import type { Metadata } from "next";
import { ArrowRight, BookA, CalendarDays, Layers, ListChecks, Quote, SpellCheck, Timer, Type } from "lucide-react";
import Link from "next/link";
import { EnglishDashboard } from "@/components/english/english-dashboard";
import { getEntryPool, getKindCounts } from "@/lib/english/content";
import { wordsOfTheDay } from "@/lib/english/practice";
import { indiaDate } from "@/lib/english/progress";
import { ui } from "@/lib/english/ui";

export const metadata: Metadata = {
  title: "English Vocabulary for Competitive Exams",
  description:
    "English vocabulary with Hindi meanings for SSC, Banking, Railway, DSSSB, RCFL and BECIL: synonyms, antonyms, idioms, one word substitution, spelling, daily words, practice and mock tests.",
  alternates: { canonical: "/english" },
};

export const dynamic = "force-dynamic";

export default async function EnglishHome() {
  const [counts, pool] = await Promise.all([getKindCounts(), getEntryPool({ kind: "word" })]);
  const today = wordsOfTheDay(pool.entries, indiaDate(new Date()), 3);

  const sections = [
    { href: "/english/synonyms", title: "Synonyms", hindi: "समानार्थी", count: counts.synonyms, icon: BookA },
    { href: "/english/antonyms", title: "Antonyms", hindi: "विलोम", count: counts.antonyms, icon: BookA },
    { href: "/english/idioms", title: "Idioms & Phrases", hindi: "मुहावरे", count: counts.idiom, icon: Quote },
    { href: "/english/one-word", title: "One Word Substitution", hindi: "एक शब्द", count: counts.one_word, icon: Type },
    { href: "/english/spelling", title: "Spelling Correction", hindi: "वर्तनी", count: counts.spelling, icon: SpellCheck },
    { href: "/english/vocabulary", title: "All vocabulary", hindi: "शब्दावली", count: counts.total, icon: Layers },
  ];

  return (
    <div className="space-y-10">
      <header className="max-w-3xl">
        <p className={ui.eyebrow}>SSC · Banking · Railway · DSSSB · RCFL · BECIL</p>
        <h1 className={`mt-2 ${ui.h1}`}>English Vocabulary Preparation</h1>
        <p className={`mt-3 ${ui.body}`}>
          Learn exam vocabulary with Hindi meanings, pronunciation, diagrams and examples, then practise with MCQs, flashcards, daily challenges and timed
          mock tests. No sign-up needed: your progress is saved for this browser.
        </p>
      </header>

      <EnglishDashboard totalWords={counts.total} />

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className={ui.h2}>Topics</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {sections.map(({ href, title, hindi, count, icon: Icon }) => (
              <Link key={href} href={href} className="card card-hover flex items-center gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-bold text-slate-950 dark:text-white">{title}</span>
                  <span className={ui.small}>
                    <span lang="hi">{hindi}</span> · {count} entries
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <h2 className={ui.h2}>Today&apos;s words</h2>
          {today.map((entry) => (
            <Link key={entry.id} href={`/english/word/${entry.id}`} className="card card-hover block p-4">
              <span className="font-bold text-slate-950 dark:text-white">{entry.headword}</span>{" "}
              <span lang="hi" className="text-blue-700 dark:text-blue-300">— {entry.hindi}</span>
              <span className={`mt-1 block ${ui.small}`}>{entry.definition}</span>
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-2">
            <Link href="/english/daily" className={ui.secondary}>
              <CalendarDays className="h-4 w-4" /> Daily
            </Link>
            <Link href="/english/practice" className={ui.secondary}>
              <ListChecks className="h-4 w-4" /> Practice
            </Link>
            <Link href="/english/mock-tests" className={`${ui.primary} col-span-2`}>
              <Timer className="h-4 w-4" /> Take a mock test
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
