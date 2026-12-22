import type { Metadata } from "next";
import { SubjectNotesGrid } from "@/components/subject-notes";
import { getAllArticles } from "@/lib/dynamic-content";
import { gateNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "GATE CSE notes",
  description: "Subject-wise written notes for GATE Computer Science, with worked examples and diagrams.",
  alternates: { canonical: "/notes" },
};

export const dynamic = "force-dynamic";

export default async function NotesPage() {
  const groups = gateNotes(await getAllArticles());

  return (
    <section className="container-page py-10 sm:py-14">
      <p className="eyebrow">Notes</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">GATE CSE notes</h1>
      <p className="mt-3 max-w-2xl leading-7 text-gray-400">
        Written notes grouped by subject. Open one to read it, or pick a subject for its videos and quizzes too.
      </p>
      <div className="mt-8">
        <SubjectNotesGrid groups={groups} />
      </div>
    </section>
  );
}
