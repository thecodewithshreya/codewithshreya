import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PyqWorksheet } from "@/components/pyq-worksheet";
import { getPracticeQuestions } from "@/lib/pyq-content";
import { getPyqSubject, practiceHref, questionsForChapter } from "@/lib/pyq-practice";

type Props = { params: Promise<{ subject: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const subject = getPyqSubject((await params).subject);
  if (!subject) return {};

  return {
    title: `${subject.name} GATE PYQ Worksheet (PDF)`,
    description: `Printable chapter-wise worksheet of GATE CSE ${subject.name} previous year questions, with space to solve and an answer key.`,
    alternates: { canonical: `${practiceHref(subject.slug)}/worksheet` },
  };
}

export default async function PyqSubjectWorksheetPage({ params }: Props) {
  const subject = getPyqSubject((await params).subject);
  if (!subject) notFound();

  const all = await getPracticeQuestions();

  return (
    <PyqWorksheet
      heading={subject.name}
      subheading="Chapter-wise worksheet"
      backHref={practiceHref(subject.slug)}
      backLabel={`Practise ${subject.name} online`}
      sections={subject.chapters.map((chapter) => ({
        title: chapter.name,
        questions: questionsForChapter(all, subject.slug, chapter.slug),
      }))}
    />
  );
}
