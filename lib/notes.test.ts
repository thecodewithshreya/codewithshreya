import { describe, expect, it } from "vitest";
import { articles } from "@/lib/data";
import { gateNotes } from "@/lib/notes";

describe("gateNotes", () => {
  const groups = gateNotes(articles);

  it("lists only subjects that have notes", () => {
    expect(groups.length).toBeGreaterThan(0);
    for (const group of groups) expect(group.notes.length, group.subject.slug).toBeGreaterThan(0);
    expect(gateNotes([])).toEqual([]);
  });

  it("keeps to published articles on the GATE syllabus", () => {
    const slugs = groups.flatMap((group) => group.notes.map((note) => note.slug));
    expect(slugs).toContain("sql-joins-without-confusion");
    expect(slugs).not.toContain(null);
    expect(slugs).not.toContain("fix-full-c-drive-windows-11");
    expect(groups.every((group) => group.subject.tracks.includes("gate"))).toBe(true);
  });
});
