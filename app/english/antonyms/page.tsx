import type { Metadata } from "next";
import { TopicPage } from "@/components/english/topic-page";
import { topics } from "@/lib/english/topics";

export const metadata: Metadata = {
  title: "Antonyms for Competitive Exams",
  description: "Antonyms with Hindi meanings, opposite-word diagrams, examples and practice MCQs for SSC, Banking and Railway exams.",
  alternates: { canonical: "/english/antonyms" },
};

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <TopicPage config={topics.antonyms} searchParams={await searchParams} />;
}