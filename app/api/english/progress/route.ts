import { NextResponse } from "next/server";
import { badRequest, hasDatabase, learnerIdFrom, unavailable } from "@/lib/english/api";
import { summarizeProgress, type AttemptRecord } from "@/lib/english/progress";
import type { AttemptMode } from "@/lib/english/types";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// GET /api/english/progress  (header x-learner-id)
export async function GET(request: Request) {
  const learnerId = learnerIdFrom(request);
  if (!learnerId) return badRequest("Missing or invalid learner id.");
  if (!hasDatabase()) return unavailable();

  try {
    const prisma = getPrisma();
    const [attempts, states, bookmarks] = await Promise.all([
      prisma.englishAttempt.findMany({
        where: { learnerId },
        select: { mode: true, day: true, total: true, correct: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 5000,
      }),
      prisma.englishProgress.findMany({
        where: { learnerId },
        select: { entryId: true, lastCorrect: true },
        orderBy: { lastSeenAt: "desc" },
      }),
      prisma.englishBookmark.count({ where: { learnerId } }),
    ]);

    const records: AttemptRecord[] = attempts.map((attempt) => ({
      mode: attempt.mode as AttemptMode,
      day: attempt.day,
      total: attempt.total,
      correct: attempt.correct,
      createdAt: attempt.createdAt.toISOString(),
    }));

    return NextResponse.json({ ...summarizeProgress(records, states), bookmarks, source: "server" });
  } catch (error) {
    console.error("Progress read failed", error);
    return unavailable();
  }
}
