import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { badRequest } from "@/lib/english/api";
import { isDifficulty, questionTopics } from "@/lib/english/types";
import { getPrisma } from "@/lib/prisma";
import { parseQuizText } from "@/lib/quiz-format";

export const dynamic = "force-dynamic";

const unavailable = (error: unknown) => {
  console.error("Admin English questions failed", error);
  return NextResponse.json({ error: "The database is unavailable." }, { status: 503 });
};

export async function GET(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const topic = new URL(request.url).searchParams.get("topic") ?? "";
  try {
    const rows = await getPrisma().englishQuestion.findMany({
      where: topic ? { topic } : {},
      include: { options: { orderBy: { position: "asc" } } },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    return NextResponse.json({ questions: rows });
  } catch (error) {
    return unavailable(error);
  }
}

// POST { topic, difficulty?, text } — text in the quiz format (Q: / - / * / >).
export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  const topic = String(body?.topic ?? "");
  if (!(questionTopics as readonly string[]).includes(topic)) return badRequest(`Topic must be one of: ${questionTopics.join(", ")}.`);
  const difficulty = isDifficulty(body?.difficulty) ? body.difficulty : "medium";
  if (typeof body?.text !== "string" || !body.text.trim()) return badRequest("Write at least one question.");

  let parsed;
  try {
    parsed = parseQuizText(body.text);
  } catch (error) {
    return badRequest(error instanceof Error ? error.message : "Could not read the questions.");
  }
  if (parsed.some((item) => item.question.length > 1000 || (item.explanation ?? "").length > 1000 || item.options.some((option) => option.length > 300))) {
    return badRequest("Questions and explanations must be under 1000 characters, options under 300.");
  }

  try {
    const prisma = getPrisma();
    await prisma.$transaction(
      parsed.map((item) =>
        prisma.englishQuestion.create({
          data: {
            topic,
            difficulty,
            question: item.question,
            explanation: item.explanation ?? "",
            options: {
              create: item.options.map((text, position) => ({ text, position, isCorrect: position === item.answer })),
            },
          },
        }),
      ),
    );
    return NextResponse.json({ created: parsed.length }, { status: 201 });
  } catch (error) {
    return unavailable(error);
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^[\w-]{1,60}$/.test(id)) return badRequest("Invalid id.");
  try {
    await getPrisma().englishQuestion.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    return unavailable(error);
  }
}
