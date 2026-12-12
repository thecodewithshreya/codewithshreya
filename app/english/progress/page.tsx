import type { Metadata } from "next";
import { ProgressView } from "@/components/english/progress-view";
import { getKindCounts } from "@/lib/english/content";
import { ui } from "@/lib/english/ui";

export const metadata: Metadata = {
  title: "My Progress · English",
  description: "Your English vocabulary progress: streak, accuracy, weekly activity and words to revise.",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function ProgressPage() {
  const counts = await getKindCounts();
  return (
    <div className="space-y-6">
      <header>
        <p className={ui.eyebrow}>English preparation</p>
        <h1 className={`mt-2 ${ui.h1}`}>My progress</h1>
      </header>
      <ProgressView totalWords={counts.total} />
    </div>
  );
}
