import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { addDays, indiaDate } from "@/lib/english/progress";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Student statistics for the admin English manager (anonymous learners).
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const prisma = getPrisma();
    const today = indiaDate(new Date());
    const weekStart = addDays(today, -6);
    const [entries, questions, learners, activeWeek, attempts, answers, hardest, bookmarks] = await Promise.all([
      prisma.englishEntry.groupBy({ by: ["kind"], _count: { _all: true } }),
      prisma.englishQuestion.count(),
      prisma.englishLearner.count(),
      prisma.englishAttempt.groupBy({ by: ["learnerId"], where: { day: { gte: weekStart } } }),
      prisma.englishAttempt.groupBy({ by: ["day"], where: { day: { gte: weekStart } }, _sum: { total: true, correct: true }, _count: { _all: true } }),
      prisma.englishAttempt.aggregate({ _sum: { total: true, correct: true } }),
      prisma.englishProgress.groupBy({
        by: ["entryId"],
        _sum: { wrong: true, correct: true },
        orderBy: { _sum: { wrong: "desc" } },
        take: 10,
      }),
      prisma.englishBookmark.count(),
    ]);
    const hardestEntries = await prisma.englishEntry.findMany({
      where: { id: { in: hardest.map((row) => row.entryId) } },
      select: { id: true, headword: true, kind: true },
    });
    const names = new Map(hardestEntries.map((entry) => [entry.id, entry]));
    const total = answers._sum.total ?? 0;
    const correct = answers._sum.correct ?? 0;

    return NextResponse.json({
      entries: Object.fromEntries(entries.map((row) => [row.kind, row._count._all])),
      questions,
      learners,
      activeThisWeek: activeWeek.length,
      answered: total,
      accuracy: total ? Math.round((correct / total) * 100) : 0,
      bookmarks,
      week: Array.from({ length: 7 }, (_, index) => {
        const day = addDays(weekStart, index);
        const row = attempts.find((item) => item.day === day);
        return { day, attempts: row?._count._all ?? 0, answered: row?._sum.total ?? 0, correct: row?._sum.correct ?? 0 };
      }),
      mostMissed: hardest
        .filter((row) => (row._sum.wrong ?? 0) > 0 && names.has(row.entryId))
        .map((row) => ({ ...names.get(row.entryId)!, wrong: row._sum.wrong ?? 0, correct: row._sum.correct ?? 0 })),
    });
  } catch (error) {
    console.error("Admin English stats failed", error);
    return NextResponse.json({ error: "The database is unavailable." }, { status: 503 });
  }
}
