import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PyqPracticeIndex, type PracticeIndexSubject } from "@/components/pyq-practice-index";
import { getPracticeQuestions } from "@/lib/pyq-content";
import { practiceHref, pyqSubjects, questionsForChapter } from "@/lib/pyq-practice";

export const metadata: Metadata = {
  title: "Topic-wise GATE CSE Previous Year Questions",
  description:
    "Practise GATE CSE previous year questions chapter by chapter, with worked solutions, year and marks filters, and progress saved in your browser.",
  alternates: { canonical: "/pyq/practice" },
};

export const dynamic = "force-dynamic";

export default async function PyqPracticePage() {
  const questions = await getPracticeQuestions();
  const subjects: PracticeIndexSubject[] = pyqSubjects.flatMap((subject) => {
    const chapters = subject.chapters.map((chapter) => ({
      slug: chapter.slug,
      name: chapter.name,
      href: practiceHref(subject.slug, chapter.slug),
      ids: questionsForChapter(questions, subject.slug, chapter.slug).map((question) => question.id),
    })).filter((chapter) => chapter.ids.length);
    if (!chapters.length) return [];

    return [{
      slug: subject.slug,
      name: subject.name,
      href: practiceHref(subject.slug),
      total: chapters.reduce((sum, chapter) => sum + chapter.ids.length, 0),
      chapters,
    }];
  });

  return (
    <section className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <Link href="/pyq" className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-violet-300">
          <ArrowLeft size={16} /> Full question papers
        </Link>
        <header className="mb-8 mt-6">
          <p className="eyebrow">Previous year questions</p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-slate-50 sm:text-4xl">
            Topic-wise GATE CSE practice
          </h1>
          <p className="mt-3 max-w-2xl text-gray-400">
            {questions.length} questions from past GATE papers, sorted into {subjects.length} subjects. Pick a
            chapter, answer each question, then read the worked solution. Your progress is saved in this browser.
          </p>
        </header>

        <PyqPracticeIndex subjects={subjects} />
      </div>
    </section>
  );
}
