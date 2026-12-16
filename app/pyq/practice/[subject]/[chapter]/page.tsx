import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { PyqPracticePlayer } from "@/components/pyq-practice-player";
import { getPracticeQuestions } from "@/lib/pyq-content";
import { getPyqChapter, practiceHref, pyqSubjects, questionsForChapter } from "@/lib/pyq-practice";
import { getSubject, subjectHref } from "@/lib/subjects";

type Props = { params: Promise<{ subject: string; chapter: string }> };

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return pyqSubjects.flatMap((subject) =>
    subject.chapters.map((chapter) => ({ subject: subject.slug, chapter: chapter.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: subjectSlug, chapter: chapterSlug } = await params;
  const found = getPyqChapter(subjectSlug, chapterSlug);
  if (!found) return {};

  return {
    title: `${found.chapter.name} GATE CSE Previous Year Questions`,
    description: `GATE CSE previous year questions on ${found.chapter.name} (${found.subject.name}) with worked solutions.`,
    alternates: { canonical: practiceHref(subjectSlug, chapterSlug) },
  };
}

export default async function PyqChapterPracticePage({ params }: Props) {
  const { subject: subjectSlug, chapter: chapterSlug } = await params;
  const found = getPyqChapter(subjectSlug, chapterSlug);
  if (!found) notFound();

  const { subject, chapter } = found;
  const questions = questionsForChapter(await getPracticeQuestions(), subject.slug, chapter.slug);
  const hub = subject.siteSubject ? getSubject(subject.siteSubject) : undefined;

  return (
    <section className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href={practiceHref(subject.slug)}
          className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-violet-300"
        >
          <ArrowLeft size={16} /> {subject.name}
        </Link>
        <header className="mb-6 mt-6">
          <p className="eyebrow">{subject.name} · GATE CSE PYQs</p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-slate-50">{chapter.name}</h1>
          {hub ? (
            <p className="mt-3 text-sm text-gray-400">
              Need the concepts first? Read the notes and watch the lectures on the{" "}
              <Link href={subjectHref(hub)} className="text-violet-300 hover:underline">
                {hub.name} page
              </Link>
              .
            </p>
          ) : null}
          {questions.length ? (
            <Link
              href={`${practiceHref(subject.slug, chapter.slug)}/worksheet`}
              className="button-secondary mt-4 inline-flex items-center gap-2"
            >
              <Download size={16} /> Download PDF worksheet
            </Link>
          ) : null}
        </header>

        <PyqPracticePlayer
          questions={questions}
          title={chapter.name}
          href={practiceHref(subject.slug, chapter.slug)}
        />
      </div>
    </section>
  );
}
