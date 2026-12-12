import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Flashcards } from "@/components/flashcards";
import { TitleText } from "@/components/title-text";
import { getQuizBySlug } from "@/lib/dynamic-content";
import { plainTitle } from "@/lib/title";

type CardsPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: CardsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const quiz = await getQuizBySlug(slug);
  if (!quiz) return {};

  return {
    title: `${plainTitle(quiz.title)} Flashcards`,
    description: `Swipe through ${quiz.items.length} ${quiz.topic} flashcards on your phone: think, reveal, and swipe.`,
    alternates: { canonical: `/quizzes/${quiz.slug}/cards` },
  };
}

export default async function QuizCardsPage({ params }: CardsPageProps) {
  const { slug } = await params;
  const quiz = await getQuizBySlug(slug);
  if (!quiz || !quiz.items.length) notFound();

  return (
    <section className="container-page py-8 sm:py-14">
      <div className="mx-auto max-w-xl">
        <Link
          href={`/quizzes/${quiz.slug}`}
          className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-violet-300"
        >
          <ArrowLeft size={16} /> Back to the quiz
        </Link>
        <header className="mt-6 mb-6">
          <p className="eyebrow">Flashcards · {quiz.topic}</p>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">
            <TitleText title={quiz.title} />
          </h1>
        </header>
        <Flashcards slug={quiz.slug} items={quiz.items} />
      </div>
    </section>
  );
}
