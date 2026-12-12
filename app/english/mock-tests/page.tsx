import type { Metadata } from "next";
import { MockTestPicker } from "@/components/english/mock-test-picker";
import { getCategories } from "@/lib/english/content";
import { ui } from "@/lib/english/ui";

export const metadata: Metadata = {
  title: "English Vocabulary Mock Tests",
  description: "Timed English vocabulary mock tests for SSC, Banking, Railway, DSSSB, RCFL and BECIL exams, with answers and explanations.",
  alternates: { canonical: "/english/mock-tests" },
};

export const dynamic = "force-dynamic";

export default async function MockTestsPage() {
  const categories = await getCategories();
  return (
    <div className="space-y-6">
      <header className="max-w-3xl">
        <p className={ui.eyebrow}>English preparation</p>
        <h1 className={`mt-2 ${ui.h1}`}>Mock tests</h1>
        <p className={`mt-3 ${ui.body}`}>
          Timed tests with a fresh random set every time. As in the real exam, answers and explanations are shown only after you submit.
        </p>
      </header>
      <MockTestPicker categories={categories} />
    </div>
  );
}
