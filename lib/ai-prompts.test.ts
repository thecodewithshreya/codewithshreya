import { describe, expect, it } from "vitest";
import {
  compilerPrompt,
  explainPrompt,
  parseCompilerHelpRequest,
  parseDraftRequest,
  parseExplainRequest,
} from "@/lib/ai-prompts";

describe("parseExplainRequest", () => {
  const valid = {
    question: "Which data structure follows LIFO order?",
    options: ["Queue", "Stack"],
    correct: "Stack",
    chosen: "Queue",
  };

  it("accepts a quiz answer and builds a prompt with lettered options", () => {
    const parsed = parseExplainRequest(valid);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const prompt = explainPrompt(parsed.value);
    expect(prompt).toContain("A. Queue\nB. Stack");
    expect(prompt).toContain("The student answered: Queue");
  });

  it("handles a numerical question with no options and no answer", () => {
    const parsed = parseExplainRequest({ question: "Compute 2+2", correct: "4" });
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(explainPrompt(parsed.value)).toContain("did not answer");
  });

  it("rejects missing answers, oversized fields and bad options", () => {
    expect(parseExplainRequest({ question: "Q" }).ok).toBe(false);
    expect(parseExplainRequest({ ...valid, question: "x".repeat(4001) }).ok).toBe(false);
    expect(parseExplainRequest({ ...valid, options: [1, 2] }).ok).toBe(false);
    expect(parseExplainRequest({ ...valid, options: Array(11).fill("a") }).ok).toBe(false);
    expect(parseExplainRequest(null).ok).toBe(false);
  });
});

describe("parseCompilerHelpRequest", () => {
  it("accepts supported languages only", () => {
    expect(parseCompilerHelpRequest({ language: "python", code: "print(1)", output: "1" }).ok).toBe(true);
    expect(parseCompilerHelpRequest({ language: "ruby", code: "puts 1" }).ok).toBe(false);
    expect(parseCompilerHelpRequest({ language: "python", code: " " }).ok).toBe(false);
  });

  it("puts the code and error in the prompt", () => {
    const parsed = parseCompilerHelpRequest({ language: "cpp", code: "int main(){}", output: "error: x" });
    if (!parsed.ok) throw new Error(parsed.error);
    const prompt = compilerPrompt(parsed.value);
    expect(prompt).toContain("Language: C++");
    expect(prompt).toContain("error: x");
    expect(prompt).toContain("Program input: (empty)");
  });
});

describe("parseDraftRequest", () => {
  it("needs a known kind and a title", () => {
    expect(parseDraftRequest({ kind: "article", title: "TCP handshake" }).ok).toBe(true);
    expect(parseDraftRequest({ kind: "video", title: "TCP" }).ok).toBe(false);
    expect(parseDraftRequest({ kind: "quiz", title: "" }).ok).toBe(false);
  });
});
