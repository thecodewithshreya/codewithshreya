import { explainPrompt, explainSystem, parseExplainRequest } from "@/lib/ai-prompts";
import { handleAiRequest } from "@/lib/ai-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function POST(request: Request) {
  return handleAiRequest(request, {
    scope: "aiTutor",
    parse: parseExplainRequest,
    build: (value) => ({ system: explainSystem, messages: [{ role: "user", content: explainPrompt(value) }] }),
  });
}
