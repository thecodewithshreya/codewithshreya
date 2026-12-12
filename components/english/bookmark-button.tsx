"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useEnglish } from "@/components/english/english-provider";

export function BookmarkButton({ entryId, label, compact = false }: { entryId: string; label: string; compact?: boolean }) {
  const { ready, isBookmarked, toggleBookmark } = useEnglish();
  const saved = ready && isBookmarked(entryId);
  return (
    <button
      type="button"
      onClick={() => toggleBookmark(entryId)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${label} from bookmarks` : `Bookmark ${label}`}
      title={saved ? "Bookmarked" : "Bookmark"}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold transition ${
        compact ? "h-9 w-9" : "px-3 py-2"
      } ${
        saved
          ? "border-blue-500/50 bg-blue-500/10 text-blue-700 dark:text-blue-200"
          : "border-line text-slate-600 hover:border-blue-400 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-200"
      }`}
    >
      {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
      {!compact && (saved ? "Bookmarked" : "Bookmark")}
    </button>
  );
}
