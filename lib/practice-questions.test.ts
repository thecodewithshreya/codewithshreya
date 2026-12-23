import { describe, expect, it } from "vitest";
import { articles } from "@/lib/data";
import { practiceKinds, practiceQuestions, toCardQuestion } from "@/lib/practice-questions";
import { isCorrect } from "@/lib/pyq-practice";

describe("practice questions", () => {
  it("have unique ids and cover every type", () => {
    expect(new Set(practiceQuestions.map((item) => item.id)).size).toBe(practiceQuestions.length);
    for (const { kind } of practiceKinds) {
      expect(practiceQuestions.filter((item) => item.kind === kind).length, kind).toBeGreaterThan(0);
    }
  });

  it.each(practiceQuestions)("$id is complete and accepts its own answer", (item) => {
    const card = toCardQuestion(item);
    expect(item.explanation).toBeTruthy();
    expect(Boolean(item.code)).toBe(item.kind === "code");
    if (item.noteSlug) expect(articles.some((article) => article.slug === item.noteSlug)).toBe(true);

    if (card.type === "nat") {
      expect(item.options).toEqual([]);
      expect(isCorrect(card, String(item.range?.[1]))).toBe(true);
    } else {
      expect(new Set(item.options).size).toBe(item.options.length);
      if (card.type === "mcq") expect(item.answers).toHaveLength(1);
      else expect(item.answers.length).toBeLessThan(item.options.length);
      expect(isCorrect(card, item.answers)).toBe(true);
    }
  });
});
