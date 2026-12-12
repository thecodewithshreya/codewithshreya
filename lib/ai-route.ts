import { NextResponse } from "next/server";
import { aiErrorResponse, aiNotConfiguredResponse, askClaude, isAiConfigured, type AiEffort, type AiMessage } from "@/lib/ai";
import { checkRateLimit, type RateLimitScope } from "@/lib/rate-limit";

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

// Shared flow for the AI API routes: validate, rate limit, ask Claude, return { text }.
export async function handleAiRequest<T>(
  request: Request,
  {
    scope,
    parse,
    build,
    effort,
    maxTokens,
  }: {
    scope: RateLimitScope;
    parse: (payload: unknown) => Parsed<T>;
    build: (value: T) => { system: string; messages: AiMessage[] };
    effort?: AiEffort;
    maxTokens?: number;
  },
) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = parse(payload);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  if (!isAiConfigured()) return aiNotConfiguredResponse();

  const limited = await checkRateLimit(request, scope);
  if (limited) return limited;

  try {
    const text = await askClaude({ ...build(parsed.value), effort, maxTokens });
    return NextResponse.json({ text });
  } catch (error) {
    return aiErrorResponse(error);
  }
}
