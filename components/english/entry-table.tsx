import Link from "next/link";
import { BookmarkButton } from "@/components/english/bookmark-button";
import { difficultyLabel, type VocabEntry } from "@/lib/english/types";
import { difficultyDot, ui } from "@/lib/english/ui";

export type TableVariant = "synonyms" | "antonyms" | "words" | "idioms" | "one_word" | "spelling";

function Level({ entry }: { entry: VocabEntry }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-gray-400">
      <span className={`h-2 w-2 rounded-full ${difficultyDot[entry.difficulty]}`} />
      {difficultyLabel[entry.difficulty]}
    </span>
  );
}

const th = "px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-gray-400";
const td = "px-3 py-3 align-top text-sm text-slate-700 dark:text-gray-200";

export function EntryTable({ entries, variant }: { entries: VocabEntry[]; variant: TableVariant }) {
  if (entries.length === 0) {
    return <p className={`rounded-lg border border-dashed border-line p-6 text-center ${ui.muted}`}>No entries match. Clear the filters to see everything.</p>;
  }

  const head =
    variant === "one_word"
      ? ["Description", "One word", "Hindi"]
      : variant === "spelling"
        ? ["Correct spelling", "Common mistakes", "Hindi / meaning"]
        : variant === "idioms"
          ? ["Idiom / phrase", "Hindi meaning", "Meaning"]
          : variant === "antonyms"
            ? ["Word", "Hindi", "Antonyms", "Synonyms"]
            : variant === "synonyms"
              ? ["Word", "Hindi", "Synonyms", "Antonym"]
              : ["Word", "Hindi", "Meaning", "Synonyms / antonyms"];

  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[640px] border-collapse">
        <thead className="bg-slate-50 dark:bg-white/[0.03]">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className={th}>
                {label}
              </th>
            ))}
            <th scope="col" className={th}>
              Level
            </th>
            <th scope="col" className={`${th} w-12`}>
              <span className="sr-only">Bookmark</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {entries.map((entry) => {
            const word = (
              <Link href={`/english/word/${entry.id}`} className={ui.link}>
                {entry.headword}
              </Link>
            );
            const hindi = (
              <span lang="hi" className={ui.hindi}>
                {entry.hindi}
                {entry.transliteration && <span className="block text-xs font-normal text-slate-500 dark:text-gray-400">{entry.transliteration}</span>}
              </span>
            );
            let cells: React.ReactNode[];
            if (variant === "one_word") cells = [entry.definition, word, hindi];
            else if (variant === "spelling") cells = [word, <span key="v" className="text-rose-700 line-through decoration-rose-400/60 dark:text-rose-300">{entry.variants.join(", ")}</span>, <span key="m">{hindi}<span className="block text-xs text-slate-500 dark:text-gray-400">{entry.definition}</span></span>];
            else if (variant === "idioms") cells = [word, hindi, entry.definition];
            else if (variant === "antonyms") cells = [word, hindi, <span key="a" className="text-purple-700 dark:text-purple-300">{entry.antonyms.join(", ")}</span>, entry.synonyms.join(", ")];
            else if (variant === "synonyms") cells = [word, hindi, <span key="s" className="text-blue-700 dark:text-blue-300">{entry.synonyms.join(", ")}</span>, entry.antonyms[0] ?? "—"];
            else cells = [word, hindi, entry.definition, [entry.synonyms.slice(0, 3).join(", "), entry.antonyms.length ? `≠ ${entry.antonyms[0]}` : ""].filter(Boolean).join(" · ")];

            return (
              <tr key={entry.id} className="hover:bg-blue-500/[0.03]">
                {cells.map((cell, index) => (
                  <td key={index} className={`${td} ${index === 0 ? "font-semibold" : ""}`}>
                    {cell}
                  </td>
                ))}
                <td className={td}>
                  <Level entry={entry} />
                </td>
                <td className={td}>
                  <BookmarkButton entryId={entry.id} label={entry.headword} compact />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
