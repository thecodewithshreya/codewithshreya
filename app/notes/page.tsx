import type { Metadata } from "next";
import Link from "next/link";
import { ReadingProgressBar } from "@/components/progress-badges";
import { NoteList } from "@/components/subject-notes";
import { getAllArticles } from "@/lib/dynamic-content";
import { gateNotes } from "@/lib/notes";
import { subjectHref } from "@/lib/subjects";

export const metadata: Metadata = {
  title: "GATE CSE notes",
  description: "Subject-wise written notes for GATE Computer Science, with worked examples and diagrams.",
  alternates: { canonical: "/notes" },
};

export const dynamic = "force-dynamic";

export default async function NotesPage() {
  const groups = gateNotes(await getAllArticles());

  const total = groups.reduce((sum, { notes }) => sum + notes.length, 0);

  return (
    <section className="container-page py-10 sm:py-14">
      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">GATE CSE notes</h1>
      <p className="mt-3 max-w-2xl leading-7 text-gray-400">
        {total} written notes in study order. Start at the top of a subject and work down.
      </p>

      <div className="mt-10 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="Subjects" className="mb-10 lg:mb-0">
          <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1">
            {groups.map(({ subject, notes }) => (
              <li key={subject.slug}>
                <a
                  href={`#${subject.slug}`}
                  className="flex items-center justify-between gap-3 rounded-md border border-line px-3 py-2 text-sm text-gray-300 hover:text-violet-300 lg:border-transparent lg:hover:border-line"
                >
                  {subject.name} <span className="text-gray-500">{notes.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-14">
          {groups.map((group) => (
            <section key={group.subject.slug} id={group.subject.slug} className="scroll-mt-28">
              <div className="mb-5 flex items-end justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">{group.subject.name}</h2>
                  <Link
                    href={subjectHref(group.subject)}
                    className="mt-1 inline-block text-sm text-violet-300 hover:underline"
                  >
                    Videos, quizzes and past questions
                  </Link>
                </div>
                <ReadingProgressBar slugs={group.notes.flatMap((note) => (note.slug ? [note.slug] : []))} />
              </div>
              <NoteList group={group} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
