import type { Metadata } from "next";
import { BookmarksView } from "@/components/english/bookmarks-view";
import { ui } from "@/lib/english/ui";

export const metadata: Metadata = {
  title: "My Bookmarks · English",
  description: "Your saved English words, idioms and spellings, with flashcards and practice.",
  robots: { index: false },
};

export default function BookmarksPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className={ui.eyebrow}>English preparation</p>
        <h1 className={`mt-2 ${ui.h1}`}>My bookmarks</h1>
      </header>
      <BookmarksView />
    </div>
  );
}
