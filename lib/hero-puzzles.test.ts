import { describe, expect, it } from "vitest";
import { articles } from "@/lib/data";
import { heroPuzzles } from "@/lib/hero-puzzles";

describe("heroPuzzles", () => {
  it.each(heroPuzzles)("$question has a valid answer and note", (puzzle) => {
    expect(new Set(puzzle.options).size).toBe(puzzle.options.length);
    expect(puzzle.options).toContain(puzzle.answer);
    expect(articles.some((article) => article.slug === puzzle.noteSlug)).toBe(true);
  });
});
