import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PyqWorksheet } from "@/components/pyq-worksheet";
import { getPracticeQuestions } from "@/lib/pyq-content";
import { getPyqChapter, practiceHref, questionsForChapter } from "@/lib/pyq-practice";

type Props = { params: Promise<{ subject: string; chapter: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject, chapter } = await params;
  const found = getPyqChapter(subject, chapter);
  if (!found) return {};

  return {
    title: `${found.chapter.name} GATE PYQ Worksheet (PDF)`,
    description: `Printable worksheet of GATE CSE previous year questions on ${found.chapter.name}, with space to solve and an answer key.`,
    alternates: { canonical: `${practiceHref(subject, chapter)}/worksheet` },
  };
}

export default async function PyqChapterWorksheetPage({ params }: Props) {
  const { subject: subjectSlug, chapter: chapterSlug } = await params;
  const found = getPyqChapter(subjectSlug, chapterSlug);
  if (!found) notFound();

  const { subject, chapter } = found;
  const questions = questionsForChapter(await getPracticeQuestions(), subject.slug, chapter.slug);

  return (
    <PyqWorksheet
      heading={chapter.name}
      subheading={`${subject.name} · chapter worksheet`}
      backHref={practiceHref(subject.slug, chapter.slug)}
      backLabel={`Practise ${chapter.name} online`}
      sections={[{ title: chapter.name, questions }]}
    />
  );
}
