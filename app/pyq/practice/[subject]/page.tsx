import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { PyqPracticePlayer } from "@/components/pyq-practice-player";
import { getPracticeQuestions } from "@/lib/pyq-content";
import { getPyqSubject, practiceHref, pyqSubjects, questionsForChapter, questionsForSubject } from "@/lib/pyq-practice";

type Props = { params: Promise<{ subject: string }> };

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return pyqSubjects.map((subject) => ({ subject: subject.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const subject = getPyqSubject((await params).subject);
  if (!subject) return {};

  return {
    title: `${subject.name} GATE CSE Previous Year Questions`,
    description: `Practise GATE CSE ${subject.name} previous year questions with worked solutions, filtered by year and marks.`,
    alternates: { canonical: practiceHref(subject.slug) },
  };
}

export default async function PyqSubjectPracticePage({ params }: Props) {
  const subject = getPyqSubject((await params).subject);
  if (!subject) notFound();

  const all = await getPracticeQuestions();
  const questions = questionsForSubject(all, subject.slug);

  return (
    <section className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/pyq/practice"
          className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-violet-300"
        >
          <ArrowLeft size={16} /> All subjects
        </Link>
        <header className="mb-6 mt-6">
          <p className="eyebrow">GATE CSE previous year questions</p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-slate-50">{subject.name}</h1>
          {questions.length ? (
            <Link
              href={`${practiceHref(subject.slug)}/worksheet`}
              className="button-secondary mt-4 inline-flex items-center gap-2"
            >
              <Download size={16} /> Download chapter-wise PDF worksheet
            </Link>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            {subject.chapters.map((chapter) => {
              const count = questionsForChapter(all, subject.slug, chapter.slug).length;
              return count ? (
                <Link
                  key={chapter.slug}
                  href={practiceHref(subject.slug, chapter.slug)}
                  className="rounded-lg border border-line px-3 py-1.5 text-sm text-gray-300 transition hover:border-violet-400 hover:text-violet-300"
                >
                  {chapter.name} <span className="text-gray-500">{count}</span>
                </Link>
              ) : null;
            })}
          </div>
        </header>

        <PyqPracticePlayer
          questions={questions}
          title={subject.name}
          href={practiceHref(subject.slug)}
          showChapter
        />
      </div>
    </section>
  );
}
