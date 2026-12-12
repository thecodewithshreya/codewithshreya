"use client";

import { ArrowRight, Bookmark, CheckCircle2, Flame, Target, TrendingUp, XCircle } from "lucide-react";
import Link from "next/link";
import { useEnglishProgress, type ProgressView } from "@/components/english/english-provider";
import type { AttemptMode } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

// Learner dashboard: today's target, totals, streak, accuracy and the weekly
// chart. Data comes from useEnglishProgress (server, or this browser).

const continueLink: Record<AttemptMode, { href: string; label: string }> = {
  practice: { href: "/english/practice", label: "Continue practice" },
  daily: { href: "/english/daily", label: "Continue daily vocabulary" },
  mock: { href: "/english/mock-tests", label: "Take another mock test" },
  flashcards: { href: "/english/vocabulary", label: "Continue with flashcards" },
  revision: { href: "/english/practice?mode=revision", label: "Continue revision" },
  match: { href: "/english/practice?mode=match", label: "Continue matching" },
};

function Stat({ label, value, icon: Icon, hint }: { label: string; value: string | number; icon: typeof Target; hint?: string }) {
  return (
    <div className="rounded-xl border border-line bg-white p-4 dark:bg-white/[0.03]">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-gray-400">
        <Icon className="h-4 w-4 text-blue-600 dark:text-blue-300" /> {label}
      </div>
      <p className="mt-2 text-2xl font-black tabular-nums text-slate-950 dark:text-white">{value}</p>
      {hint && <p className={`mt-1 ${ui.small}`}>{hint}</p>}
    </div>
  );
}

export function WeeklyChart({ progress }: { progress: ProgressView }) {
  const max = Math.max(1, ...progress.weekly.map((day) => day.answered));
  return (
    <figure>
      <figcaption className="text-sm font-semibold text-slate-800 dark:text-gray-100">Questions answered this week</figcaption>
      <div className="mt-4 flex h-40 items-end gap-2" role="img" aria-label={progress.weekly.map((day) => `${day.label}: ${day.answered} answered, ${day.correct} correct`).join("; ")}>
        {progress.weekly.map((day) => (
          <div key={day.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className="text-[11px] tabular-nums text-slate-500 dark:text-gray-400">{day.answered || ""}</span>
            <div className="relative w-full max-w-10 overflow-hidden rounded-t-md bg-blue-500/15" style={{ height: `${(day.answered / max) * 100}%`, minHeight: day.answered ? 4 : 2 }}>
              <div className="absolute bottom-0 w-full bg-blue-600" style={{ height: day.answered ? `${(day.correct / day.answered) * 100}%` : 0 }} />
            </div>
            <span className={`text-[11px] ${day.day === progress.today ? "font-bold text-blue-700 dark:text-blue-300" : "text-slate-500 dark:text-gray-400"}`}>{day.label}</span>
          </div>
        ))}
      </div>
      <p className={`mt-2 ${ui.small}`}>Dark blue: correct. Light blue: answered.</p>
    </figure>
  );
}

export function EnglishDashboard({ totalWords }: { totalWords: number }) {
  const progress = useEnglishProgress();

  if (!progress) {
    return <div className="grid animate-pulse grid-cols-2 gap-3 sm:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <div key={index} className="h-24 rounded-xl bg-slate-200/70 dark:bg-white/5" />)}</div>;
  }

  const targetPercent = Math.min(100, Math.round((progress.todayAnswered / progress.dailyTarget) * 100));
  const next = progress.lastMode ? continueLink[progress.lastMode] : { href: "/english/daily", label: "Start with today's words" };

  return (
    <div className="space-y-5">
      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-gray-100">
            <Target className="h-4 w-4 text-blue-600 dark:text-blue-300" /> Today&apos;s target
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-gray-300">
            {progress.todayAnswered} of {progress.dailyTarget} questions
            {targetPercent >= 100 ? " — target reached!" : ""}
          </p>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" role="progressbar" aria-valuenow={targetPercent} aria-valuemin={0} aria-valuemax={100}>
            <div className={`h-full rounded-full ${targetPercent >= 100 ? "bg-emerald-500" : "bg-gradient-to-r from-blue-600 to-purple-500"}`} style={{ width: `${targetPercent}%` }} />
          </div>
        </div>
        <Link href={next.href} className={ui.primary}>
          {next.label} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Words learned" value={progress.wordsLearned} icon={CheckCircle2} hint="Last answer was correct" />
        <Stat label="Total words" value={totalWords} icon={TrendingUp} hint="In the word list" />
        <Stat label="Streak" value={`${progress.streak} ${progress.streak === 1 ? "day" : "days"}`} icon={Flame} hint={`Best: ${progress.bestStreak}`} />
        <Stat label="Accuracy" value={`${progress.accuracy}%`} icon={Target} hint={`${progress.answered} answered`} />
        <Stat label="Correct" value={progress.correct} icon={CheckCircle2} />
        <Stat label="Incorrect" value={progress.incorrect} icon={XCircle} hint={progress.toRevise ? `${progress.toRevise} words to revise` : undefined} />
        <Stat label="Bookmarks" value={progress.bookmarks} icon={Bookmark} />
        <Stat label="Mock tests" value={progress.tests} icon={TrendingUp} />
      </div>

      <div className="card p-5">
        <WeeklyChart progress={progress} />
      </div>
      {progress.source === "browser" && (
        <p className={ui.small}>Progress is saved in this browser only right now (the server could not be reached).</p>
      )}
    </div>
  );
}
