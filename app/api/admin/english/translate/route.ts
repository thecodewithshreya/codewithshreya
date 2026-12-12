import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { badRequest } from "@/lib/english/api";
import { HindiTranslationService } from "@/lib/english/services/hindi-translation";

export const dynamic = "force-dynamic";

// POST { text } -> a machine Hindi suggestion for the admin to review. Never
// shown to learners unless an admin saves it into an entry.
export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text || text.length > 450) return badRequest("Text must be 1-450 characters.");

  const service = new HindiTranslationService();
  if (!service.suggestionsEnabled) {
    return NextResponse.json(
      { error: "Machine suggestions are off. Set HINDI_TRANSLATION_PROVIDER=mymemory to enable the free MyMemory provider." },
      { status: 503 },
    );
  }
  const result = await service.suggest(text);
  if (result.status !== "ok") return NextResponse.json({ error: "No suggestion available right now." }, { status: 503 });
  return NextResponse.json(result.data);
}
