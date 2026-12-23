import type { Metadata } from "next";
import Link from "next/link";
import { PracticeBank } from "@/components/practice-bank";
import { practiceQuestions } from "@/lib/practice-questions";

export const metadata: Metadata = {
  title: "Practice by question type: MCQ, MSQ, NAT and code output",
  description:
    "Original GATE-style computer science questions sorted by type: one correct answer, several correct answers, numerical answer and C code output, each with a solution.",
  alternates: { canonical: "/practice" },
};

export default function PracticePage() {
  return (
    <section className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Practice by question type</h1>
        <p className="mb-8 mt-3 max-w-2xl leading-7 text-gray-400">
          {practiceQuestions.length} original questions in the styles GATE uses, each with a solution. For real exam
          questions, see the{" "}
          <Link href="/pyq/practice" className="text-violet-300 hover:underline">
            previous year questions
          </Link>
          .
        </p>
        <PracticeBank />
      </div>
    </section>
  );
}
