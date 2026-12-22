import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleReadBadge } from "@/components/progress-badges";
import { TitleText } from "@/components/title-text";
import { noteSections, type SubjectNotes } from "@/lib/notes";
import { shortTitle } from "@/lib/title";

const previewCount = 4;

// Home page: one equal-height card per subject with its first few notes.
export function SubjectNotesPreview({ groups }: { groups: SubjectNotes[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map(({ subject, notes }) => (
        <section key={subject.slug} className="card flex flex-col p-5">
          <h3 className="font-semibold leading-snug text-white">{subject.name}</h3>
          <ul className="mt-3 flex-1 space-y-1">
            {notes.slice(0, previewCount).map((note) => (
              <li key={note.slug}>
                <Link
                  href={`/blog/${note.slug}`}
                  className="block py-1 text-sm leading-6 text-gray-400 hover:text-violet-300"
                >
                  <TitleText title={shortTitle(note.title)} />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={`/notes#${subject.slug}`}
            className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-medium text-violet-300 hover:underline"
          >
            {notes.length === 1 ? "1 note" : `All ${notes.length} notes`} <ArrowRight size={15} aria-hidden />
          </Link>
        </section>
      ))}
    </div>
  );
}

// Numbered reading list for one subject (/notes and the subject page).
export function NoteList({ group }: { group: SubjectNotes }) {
  const sections = noteSections(group);

  return (
    <div className="space-y-6">
      {sections.map((section, sectionIndex) => {
        const before = sections.slice(0, sectionIndex).reduce((sum, item) => sum + item.notes.length, 0);
        return (
          <div key={section.title}>
            {section.title ? <h3 className="mb-3 text-sm font-medium text-gray-400">{section.title}</h3> : null}
            <ol className="card divide-y divide-line">
              {section.notes.map((note, index) => (
                <li key={note.slug}>
                  <Link href={`/blog/${note.slug}`} className="group flex gap-4 px-4 py-4 sm:px-5">
                    <span aria-hidden className="w-6 shrink-0 pt-0.5 font-mono text-sm text-gray-500">
                      {String(before + index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-6 text-white group-hover:text-violet-300">
                        <TitleText title={shortTitle(note.title)} />
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-gray-400">{note.excerpt}</span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1 pt-0.5 text-xs leading-5 text-gray-500">
                      {note.date.replace(" read", "")}
                      {note.slug ? <ArticleReadBadge slug={note.slug} /> : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
