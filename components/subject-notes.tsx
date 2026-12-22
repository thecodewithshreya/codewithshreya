import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TitleText } from "@/components/title-text";
import type { SubjectNotes } from "@/lib/notes";
import { subjectHref } from "@/lib/subjects";

// One card per GATE subject, listing its notes (home page and /notes).
export function SubjectNotesGrid({ groups }: { groups: SubjectNotes[] }) {
  return (
    <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
      {groups.map(({ subject, notes }) => (
        <section key={subject.slug} className="card p-5">
          <h3 className="text-lg font-semibold leading-snug">
            <Link href={subjectHref(subject)} className="hover:text-violet-300">
              {subject.name}
            </Link>
          </h3>
          <ul className="mt-3 divide-y divide-line border-t border-line">
            {notes.map((note) => (
              <li key={note.slug}>
                <Link href={`/blog/${note.slug}`} className="group flex items-start justify-between gap-3 py-3 text-sm">
                  <span>
                    <span className="block font-medium leading-6 text-gray-200 group-hover:text-violet-300">
                      <TitleText title={note.title} />
                    </span>
                    <span className="mt-0.5 block text-gray-500">{note.date}</span>
                  </span>
                  <ArrowRight size={15} className="mt-1 shrink-0 text-violet-400" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
