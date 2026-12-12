import type { Metadata } from "next";
import { TopicPage } from "@/components/english/topic-page";
import { topics } from "@/lib/english/topics";

export const metadata: Metadata = {
  title: "Spelling Correction Practice",
  description: "Commonly misspelt English words with Hindi meanings, diagrams and spelling MCQs for competitive exams.",
  alternates: { canonical: "/english/spelling" },
};

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <TopicPage config={topics.spelling} searchParams={await searchParams} />;
}