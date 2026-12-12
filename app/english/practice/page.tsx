import type { Metadata } from "next";
import { PracticeSetup } from "@/components/english/practice-setup";
import { getCategories } from "@/lib/english/content";
import { isPracticeTopic } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

export const metadata: Metadata = {
  title: "English Practice: MCQ, Fill in the Blanks, Match",
  description: "Practise English vocabulary for competitive exams: MCQs, fill in the blanks, match the following, flashcards and revision of wrong answers.",
  alternates: { canonical: "/english/practice" },
};

export const dynamic = "force-dynamic";

export default async function PracticePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const modeParam = typeof params.mode === "string" ? params.mode : "";
  const mode = modeParam === "revision" ? "revision" : modeParam === "match" ? "match" : modeParam === "flashcards" ? "flashcards" : "mcq";
  const topic = typeof params.topic === "string" && isPracticeTopic(params.topic) ? params.topic : "mixed";
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <header className="max-w-3xl">
        <p className={ui.eyebrow}>English preparation</p>
        <h1 className={`mt-2 ${ui.h1}`}>Vocabulary practice</h1>
        <p className={`mt-3 ${ui.body}`}>
          Choose a topic, level and exam, then practise with MCQs, fill in the blanks, match the following or flashcards. Every wrong answer goes to your
          revision list.
        </p>
      </header>
      <PracticeSetup categories={categories} initialMode={mode} initialTopic={topic} />
    </div>
  );
}
