"use client";

import Link from "next/link";
import { EntryCards, useEntriesByIds } from "@/components/english/entry-list-client";
import { useEnglish } from "@/components/english/english-provider";
import { FlashcardDeck } from "@/components/english/flashcard-deck";
import { PracticePlayer } from "@/components/english/practice-player";
import { ui } from "@/lib/english/ui";

export function BookmarksView() {
  const { ready, bookmarks } = useEnglish();
  const entries = useEntriesByIds(ready ? bookmarks : null);

  if (!ready || entries === null) return <p className={ui.muted}>Loading bookmarks…</p>;

  if (entries.length === 0) {
    return (
      <div className="card p-6">
        <p className={ui.body}>
          No bookmarks yet. Use the bookmark button next to any word, idiom or spelling to save it here.
        </p>
        <Link href="/english/vocabulary" className={`${ui.primary} mt-4`}>
          Browse vocabulary
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <p className={ui.muted}>
        {entries.length} saved {entries.length === 1 ? "item" : "items"}. Bookmarks are stored in this browser.
      </p>
      <EntryCards entries={entries} />
      <section className="space-y-3">
        <h2 className={ui.h2}>Flashcards</h2>
        <FlashcardDeck entries={entries.slice(0, 50)} title="Bookmarks" />
      </section>
      <PracticePlayer
        key={entries.map((entry) => entry.id).join(",")}
        ids={entries.map((entry) => entry.id)}
        query={{ count: Math.min(20, entries.length) }}
        title="Practise your bookmarks"
        description="Questions only on the words you saved."
      />
    </div>
  );
}
