import { interviewMessages, interviewSystem, parseInterviewRequest } from "@/lib/ai-prompts";
import { handleAiRequest } from "@/lib/ai-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function POST(request: Request) {
  return handleAiRequest(request, {
    scope: "aiInterview",
    parse: parseInterviewRequest,
    build: ({ topic, level, messages }) => ({
      system: interviewSystem(topic, level),
      messages: interviewMessages(messages),
    }),
  });
}
