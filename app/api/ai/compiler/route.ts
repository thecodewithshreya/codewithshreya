import { compilerPrompt, compilerSystem, parseCompilerHelpRequest } from "@/lib/ai-prompts";
import { handleAiRequest } from "@/lib/ai-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function POST(request: Request) {
  return handleAiRequest(request, {
    scope: "aiTutor",
    parse: parseCompilerHelpRequest,
    build: (value) => ({ system: compilerSystem, messages: [{ role: "user", content: compilerPrompt(value) }] }),
  });
}
