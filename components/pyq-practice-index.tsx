"use client";

import { ArrowRight, ChevronDown, PlayCircle, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { getPyqAttempts, getPyqResume, useProgress, type PyqAttempt, type PyqResume } from "@/lib/progress";

export type PracticeIndexSubject = {
  slug: string;
  name: string;
  href: string;
  total: number;
  chapters: { slug: string; name: string; href: string; ids: string[] }[];
};

export function PyqPracticeIndex({ subjects }: { subjects: PracticeIndexSubject[] }) {
  const attempts = useProgress(getPyqAttempts, {} as Record<string, PyqAttempt>);
  const resume = useProgress<PyqResume | null>(getPyqResume, null);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const filtered = subjects.flatMap((subject) => {
    if (!needle || subject.name.toLowerCase().includes(needle)) return [subject];
    const chapters = subject.chapters.filter((chapter) => chapter.name.toLowerCase().includes(needle));
    return chapters.length ? [{ ...subject, chapters }] : [];
  });

  return (
    <div className="grid gap-5">
      {resume ? (
        <Link
          href={resume.href}
          className="card flex flex-wrap items-center justify-between gap-4 border-violet-500/30 p-5 transition hover:border-violet-400"
        >
          <span className="flex items-center gap-3">
            <PlayCircle size={26} className="shrink-0 text-violet-300" />
            <span>
              <span className="block font-bold text-white">Continue {resume.title}</span>
              <span className="block text-sm text-gray-400">
                You were on question {resume.position} of {resume.total}
              </span>
            </span>
          </span>
          <span className="button-primary">
            Resume <ArrowRight size={16} />
          </span>
        </Link>
      ) : null}

      <label className="relative block">
        <span className="sr-only">Search chapters</span>
        <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a subject or chapter, such as deadlock or hashing"
          className="w-full rounded-xl border border-line bg-white py-3 pl-11 pr-4 text-slate-950 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:text-white"
        />
      </label>

      {filtered.length === 0 ? <p className="card p-6 text-gray-400">No chapter matches “{query}”.</p> : null}

      <div className="grid gap-3">
        {filtered.map((subject) => {
          const ids = subject.chapters.flatMap((chapter) => chapter.ids);
          const solved = ids.filter((id) => attempts[id] === "correct").length;

          return (
            <details key={subject.slug} open={Boolean(needle)} className="card group overflow-hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-lg font-bold text-white">{subject.name}</span>
                  <span className="mt-0.5 block text-sm text-gray-400">
                    {subject.chapters.length} chapters · {subject.total} questions
                    {solved ? ` · ${solved} solved` : ""}
                  </span>
                </span>
                <ChevronDown size={20} className="shrink-0 text-gray-500 transition group-open:rotate-180" />
              </summary>

              <ul className="divide-y divide-line border-t border-line">
                {subject.chapters.map((chapter) => {
                  const chapterSolved = chapter.ids.filter((id) => attempts[id] === "correct").length;
                  const count = chapter.ids.length;

                  return (
                    <li key={chapter.slug}>
                      {count ? (
                        <Link
                          href={chapter.href}
                          className="flex items-center justify-between gap-4 px-5 py-3 text-sm transition hover:bg-violet-500/5"
                        >
                          <span className="font-medium text-gray-200">{chapter.name}</span>
                          <span className="shrink-0 text-gray-400">
                            {chapterSolved ? <span className="text-emerald-400">{chapterSolved} / </span> : null}
                            {count} question{count === 1 ? "" : "s"}
                          </span>
                        </Link>
                      ) : (
                        <span className="flex items-center justify-between gap-4 px-5 py-3 text-sm text-gray-500">
                          <span>{chapter.name}</span>
                          <span className="shrink-0">Coming soon</span>
                        </span>
                      )}
                    </li>
                  );
                })}
                {subject.total ? (
                  <li>
                    <Link
                      href={subject.href}
                      className="flex items-center gap-2 px-5 py-3 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/5"
                    >
                      Practise all {subject.name} questions <ArrowRight size={15} />
                    </Link>
                  </li>
                ) : null}
              </ul>
            </details>
          );
        })}
      </div>
    </div>
  );
}
