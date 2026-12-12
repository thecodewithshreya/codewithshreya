import { describe, expect, it } from "vitest";
import {
  compilerPrompt,
  explainPrompt,
  interviewMessages,
  maxInterviewMessages,
  parseCompilerHelpRequest,
  parseDraftRequest,
  parseExplainRequest,
  parseInterviewRequest,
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

describe("parseInterviewRequest", () => {
  it("starts an interview with no messages", () => {
    const parsed = parseInterviewRequest({ topic: "dbms", level: "Fresher", messages: [] });
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(interviewMessages(parsed.value.messages)).toEqual([
      { role: "user", content: "I'm ready. Please start the interview." },
    ]);
  });

  it("needs alternating turns that end with the student's answer", () => {
    const good = [
      { role: "assistant", content: "What is a primary key?" },
      { role: "user", content: "A unique identifier." },
    ];
    expect(parseInterviewRequest({ topic: "dbms", messages: good }).ok).toBe(true);
    expect(parseInterviewRequest({ topic: "dbms", messages: good.slice(0, 1) }).ok).toBe(false);
    expect(parseInterviewRequest({ topic: "dbms", messages: [...good].reverse() }).ok).toBe(false);
  });

  it("rejects unknown topics, long answers and long interviews", () => {
    expect(parseInterviewRequest({ topic: "chemistry", messages: [] }).ok).toBe(false);
    expect(
      parseInterviewRequest({
        topic: "os",
        messages: [
          { role: "assistant", content: "Q" },
          { role: "user", content: "x".repeat(4001) },
        ],
      }).ok,
    ).toBe(false);
    const tooLong = Array.from({ length: maxInterviewMessages + 2 }, (_, index) => ({
      role: index % 2 === 0 ? "assistant" : "user",
      content: "a",
    }));
    expect(parseInterviewRequest({ topic: "os", messages: tooLong }).ok).toBe(false);
  });

  it("defaults the level to Fresher", () => {
    const parsed = parseInterviewRequest({ topic: "hr", level: "CEO", messages: [] });
    expect(parsed.ok && parsed.value.level).toBe("Fresher");
  });
});

describe("parseDraftRequest", () => {
  it("needs a known kind and a title", () => {
    expect(parseDraftRequest({ kind: "article", title: "TCP handshake" }).ok).toBe(true);
    expect(parseDraftRequest({ kind: "video", title: "TCP" }).ok).toBe(false);
    expect(parseDraftRequest({ kind: "quiz", title: "" }).ok).toBe(false);
  });
});
