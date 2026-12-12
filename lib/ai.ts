import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

// All AI features call Claude through this file. They are optional: without
// ANTHROPIC_API_KEY the routes answer 503 and the buttons explain why.
export const aiModel = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";

export type AiMessage = { role: "user" | "assistant"; content: string };
export type AiEffort = "low" | "medium" | "high";

let client: Anthropic | null = null;

export function isAiConfigured() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

function getClient() {
  client ??= new Anthropic();
  return client;
}

export const aiRefusalText =
  "Sorry, I can't help with that one. Try asking about the computer science topic in a different way.";

export async function askClaude({
  system,
  messages,
  maxTokens = 8000,
  effort = "low",
}: {
  system: string;
  messages: AiMessage[];
  maxTokens?: number;
  effort?: AiEffort;
}) {
  const response = await getClient().beta.messages.create({
    model: aiModel,
    max_tokens: maxTokens,
    // If the model declines, the API retries on a suitable fallback model.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort },
    system,
    messages,
  });

  if (response.stop_reason === "refusal") return aiRefusalText;

  const text = response.content
    .flatMap((block) => (block.type === "text" ? [block.text] : []))
    .join("")
    .trim();

  return text || aiRefusalText;
}

export function aiNotConfiguredResponse() {
  return NextResponse.json(
    { error: "AI help is not set up on this site yet." },
    { status: 503 },
  );
}

// Turns an API failure into a message a student can act on, and logs the rest.
export function aiErrorResponse(error: unknown) {
  if (error instanceof Anthropic.RateLimitError || error instanceof Anthropic.InternalServerError) {
    return NextResponse.json(
      { error: "The AI tutor is busy right now. Please try again in a minute." },
      { status: 503 },
    );
  }

  console.error("AI request failed", error);
  return NextResponse.json({ error: "The AI tutor could not answer. Please try again later." }, { status: 502 });
}
