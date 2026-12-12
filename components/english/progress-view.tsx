"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { EnglishDashboard } from "@/components/english/english-dashboard";
import { EntryCards, useEntriesByIds } from "@/components/english/entry-list-client";
import { useEnglish, useEnglishProgress } from "@/components/english/english-provider";
import { attemptModes } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

const modeLabel: Record<(typeof attemptModes)[number], string> = {
  practice: "Practice",
  daily: "Daily challenge",
  mock: "Mock test",
  flashcards: "Flashcards",
  revision: "Revision",
  match: "Match the following",
};

export function ProgressView({ totalWords }: { totalWords: number }) {
  const progress = useEnglishProgress();
  const { localAttempts } = useEnglish();
  const revise = useEntriesByIds(progress ? progress.reviseIds.slice(0, 40) : null);
  const recent = [...localAttempts].reverse().slice(0, 10);

  return (
    <div className="space-y-8">
      <EnglishDashboard totalWords={totalWords} />

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className={ui.h2}>Words to revise {progress ? `(${progress.toRevise})` : ""}</h2>
          {progress && progress.toRevise > 0 && (
            <Link href="/english/practice?mode=revision" className={ui.primary}>
              <RotateCcw className="h-4 w-4" /> Revise now
            </Link>
          )}
        </div>
        {revise === null ? (
          <p className={ui.muted}>Loading…</p>
        ) : revise.length ? (
          <EntryCards entries={revise} />
        ) : (
          <p className={ui.muted}>Nothing to revise. Words you get wrong will be listed here.</p>
        )}
      </section>

      <section className="space-y-3">
        <h2 className={ui.h2}>Recent activity in this browser</h2>
        {recent.length ? (
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[480px] text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500 dark:bg-white/[0.03] dark:text-gray-400">
                <tr>
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Type</th>
                  <th className="px-3 py-2">Score</th>
                  <th className="px-3 py-2">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-slate-700 dark:text-gray-200">
                {recent.map((attempt) => (
                  <tr key={attempt.createdAt}>
                    <td className="px-3 py-2">{attempt.day}</td>
                    <td className="px-3 py-2">{modeLabel[attempt.mode] ?? attempt.mode}</td>
                    <td className="px-3 py-2 tabular-nums">
                      {attempt.correct} / {attempt.total}
                    </td>
                    <td className="px-3 py-2 tabular-nums">{attempt.total ? Math.round((attempt.correct / attempt.total) * 100) : 0}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className={ui.muted}>No attempts yet.</p>
        )}
      </section>
    </div>
  );
}
