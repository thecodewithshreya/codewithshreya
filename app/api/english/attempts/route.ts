import { NextResponse } from "next/server";
import { badRequest, ensureLearner, hasDatabase, learnerIdFrom, unavailable } from "@/lib/english/api";
import { indiaDate, maxAnswersPerAttempt, nextReview } from "@/lib/english/progress";
import { attemptModes, type AttemptMode } from "@/lib/english/types";
import { checkRateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

type Answer = { entryId?: string; questionId?: string; type: string; correct: boolean };

function parseAttempt(body: unknown) {
  if (typeof body !== "object" || body === null) return { error: "Expected a JSON object." } as const;
  const record = body as Record<string, unknown>;
  if (!(attemptModes as readonly string[]).includes(String(record.mode))) return { error: "Unknown mode." } as const;
  if (!Array.isArray(record.answers) || record.answers.length === 0) return { error: "answers must be a non-empty list." } as const;
  if (record.answers.length > maxAnswersPerAttempt) return { error: `At most ${maxAnswersPerAttempt} answers.` } as const;

  const answers: Answer[] = [];
  for (const raw of record.answers as Record<string, unknown>[]) {
    if (typeof raw?.correct !== "boolean") return { error: "Each answer needs correct: true or false." } as const;
    const entryId = typeof raw.entryId === "string" && /^[\w-]{1,60}$/.test(raw.entryId) ? raw.entryId : undefined;
    const questionId = typeof raw.questionId === "string" && /^[\w-]{1,60}$/.test(raw.questionId) ? raw.questionId : undefined;
    const type = typeof raw.type === "string" ? raw.type.slice(0, 20) : "mcq";
    answers.push({ entryId, questionId, type, correct: raw.correct });
  }

  const duration = Number(record.durationSeconds);
  return {
    value: {
      mode: record.mode as AttemptMode,
      answers,
      durationSeconds: Number.isFinite(duration) && duration >= 0 ? Math.min(Math.round(duration), 24 * 60 * 60) : null,
    },
  } as const;
}

// POST /api/english/attempts  { mode, durationSeconds?, answers: [{ entryId?, questionId?, type, correct }] }
// Grading happens in the browser; totals are recomputed here from the answers.
export async function POST(request: Request) {
  const learnerId = learnerIdFrom(request);
  if (!learnerId) return badRequest("Missing or invalid learner id.");
  const parsed = parseAttempt(await request.json().catch(() => null));
  if ("error" in parsed) return badRequest(parsed.error ?? "Invalid attempt.");
  if (!hasDatabase()) return unavailable();

  const limited = await checkRateLimit(request, "englishWrite");
  if (limited) return limited;

  const { mode, answers, durationSeconds } = parsed.value;
  try {
    const prisma = await ensureLearner(learnerId);
    // Only link answers to entries and questions that exist in the database.
    const entryIds = [...new Set(answers.flatMap((answer) => answer.entryId ?? []))];
    const questionIds = [...new Set(answers.flatMap((answer) => answer.questionId ?? []))];
    const [entries, questions] = await Promise.all([
      prisma.englishEntry.findMany({ where: { id: { in: entryIds } }, select: { id: true } }),
      prisma.englishQuestion.findMany({ where: { id: { in: questionIds } }, select: { id: true } }),
    ]);
    const knownEntries = new Set(entries.map((entry) => entry.id));
    const knownQuestions = new Set(questions.map((question) => question.id));

    const now = new Date();
    const attempt = await prisma.englishAttempt.create({
      data: {
        learnerId,
        mode,
        day: indiaDate(now),
        total: answers.length,
        correct: answers.filter((answer) => answer.correct).length,
        durationSeconds,
        answers: {
          create: answers.map((answer) => ({
            type: answer.type,
            correct: answer.correct,
            entryId: answer.entryId && knownEntries.has(answer.entryId) ? answer.entryId : null,
            questionId: answer.questionId && knownQuestions.has(answer.questionId) ? answer.questionId : null,
          })),
        },
      },
      select: { id: true },
    });

    // Latest result per entry, for "words learned" and the revision list.
    const latest = new Map<string, boolean>();
    for (const answer of answers) if (answer.entryId && knownEntries.has(answer.entryId)) latest.set(answer.entryId, answer.correct);
    const existing = await prisma.englishProgress.findMany({ where: { learnerId, entryId: { in: [...latest.keys()] } } });
    const byEntry = new Map(existing.map((row) => [row.entryId, row]));

    await prisma.$transaction(
      [...latest].map(([entryId, correct]) => {
        const row = byEntry.get(entryId);
        const streak = correct ? (row?.streak ?? 0) + 1 : 0;
        const data = {
          seen: (row?.seen ?? 0) + 1,
          correct: (row?.correct ?? 0) + (correct ? 1 : 0),
          wrong: (row?.wrong ?? 0) + (correct ? 0 : 1),
          streak,
          lastCorrect: correct,
          lastSeenAt: now,
          nextReviewAt: nextReview(streak, correct, now),
        };
        return prisma.englishProgress.upsert({
          where: { learnerId_entryId: { learnerId, entryId } },
          create: { learnerId, entryId, ...data },
          update: data,
        });
      }),
    );

    return NextResponse.json({ id: attempt.id, saved: true });
  } catch (error) {
    console.error("Attempt save failed", error);
    return unavailable();
  }
}
