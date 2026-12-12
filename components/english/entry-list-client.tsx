"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookmarkButton } from "@/components/english/bookmark-button";
import { kindLabel, type VocabEntry } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

// Fetches entries by id (bookmarks, revision list) and lists them.

export function useEntriesByIds(ids: string[] | null) {
  const [entries, setEntries] = useState<VocabEntry[] | null>(null);
  const key = ids?.join(",") ?? null;
  useEffect(() => {
    if (key === null) return;
    if (!key) {
      setEntries([]);
      return;
    }
    let cancelled = false;
    fetch(`/api/english/entries?ids=${encodeURIComponent(key.split(",").slice(0, 200).join(","))}`)
      .then((response) => response.json())
      .then((data: { entries?: VocabEntry[] }) => {
        if (cancelled) return;
        const byId = new Map((data.entries ?? []).map((entry) => [entry.id, entry]));
        setEntries(key.split(",").flatMap((id) => byId.get(id) ?? []));
      })
      .catch(() => !cancelled && setEntries([]));
    return () => {
      cancelled = true;
    };
  }, [key]);
  return entries;
}

export function EntryCards({ entries }: { entries: VocabEntry[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {entries.map((entry) => (
        <li key={entry.id} className="card flex items-start justify-between gap-3 p-4">
          <div>
            <p className={ui.small}>{kindLabel[entry.kind]}</p>
            <Link href={`/english/word/${entry.id}`} className="font-bold text-slate-950 hover:underline dark:text-white">
              {entry.headword}
            </Link>
            <p lang="hi" className="text-sm text-blue-700 dark:text-blue-300">
              {entry.hindi}
            </p>
            <p className={`mt-1 ${ui.small}`}>{entry.definition}</p>
          </div>
          <BookmarkButton entryId={entry.id} label={entry.headword} compact />
        </li>
      ))}
    </ul>
  );
}
