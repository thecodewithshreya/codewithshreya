import { requireAdmin } from "@/lib/admin-auth";
import { articleDraftSystem, draftPrompt, parseDraftRequest, quizDraftSystem } from "@/lib/ai-prompts";
import { handleAiRequest } from "@/lib/ai-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Long drafts can take a while to write.
export const maxDuration = 300;

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  return handleAiRequest(request, {
    scope: "aiAdmin",
    parse: parseDraftRequest,
    effort: "medium",
    maxTokens: 16000,
    build: (value) => ({
      system: value.kind === "article" ? articleDraftSystem : quizDraftSystem,
      messages: [{ role: "user", content: draftPrompt(value) }],
    }),
  });
}
