import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MockInterview } from "@/components/mock-interview";
import { isAiConfigured } from "@/lib/ai";

export const metadata: Metadata = {
  title: "AI Mock Interview",
  description:
    "Practise a technical interview with an AI interviewer: DSA, DBMS, OS, networks, OOP and HR questions with a score and model answer after every reply.",
  alternates: { canonical: "/interview-prep/mock-interview" },
};

export const dynamic = "force-dynamic";

export default function MockInterviewPage() {
  return (
    <section className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/interview-prep"
          className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-300"
        >
          <ArrowLeft size={16} /> Interview preparation
        </Link>
        <header className="mt-6 mb-8">
          <p className="eyebrow">Practice like the real round</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">AI mock interview</h1>
          <p className="mt-3 text-gray-400">
            Answer five questions on one topic and get honest feedback on each answer, the way a good interviewer
            would give it.
          </p>
        </header>
        {isAiConfigured() ? (
          <MockInterview />
        ) : (
          <div className="card p-6 text-gray-400">The AI interviewer is not available right now. Please check back soon.</div>
        )}
      </div>
    </section>
  );
}
