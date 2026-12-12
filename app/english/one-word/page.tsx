import type { Metadata } from "next";
import { TopicPage } from "@/components/english/topic-page";
import { topics } from "@/lib/english/topics";

export const metadata: Metadata = {
  title: "One Word Substitution with Hindi Meanings",
  description: "One word substitutions with Hindi meanings, word roots, examples and practice MCQs for SSC, Banking and Railway exams.",
  alternates: { canonical: "/english/one-word" },
};

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <TopicPage config={topics.oneWord} searchParams={await searchParams} />;
}