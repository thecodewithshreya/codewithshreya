import type { Metadata } from "next";
import { TopicPage } from "@/components/english/topic-page";
import { topics } from "@/lib/english/topics";

export const metadata: Metadata = {
  title: "Idioms and Phrases with Hindi Meanings",
  description: "Idioms and phrases with literal and actual meanings, Hindi translations, diagrams and practice MCQs for competitive exams.",
  alternates: { canonical: "/english/idioms" },
};

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <TopicPage config={topics.idioms} searchParams={await searchParams} />;
}