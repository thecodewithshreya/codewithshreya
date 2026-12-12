import type { Metadata } from "next";
import { TopicPage } from "@/components/english/topic-page";
import { topics } from "@/lib/english/topics";

export const metadata: Metadata = {
  title: "Synonyms for SSC, Banking and Railway Exams",
  description: "Synonyms with Hindi meanings, diagrams, examples, practice MCQs and flashcards for SSC, Banking, Railway, DSSSB, RCFL and BECIL exams.",
  alternates: { canonical: "/english/synonyms" },
};

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <TopicPage config={topics.synonyms} searchParams={await searchParams} />;
}