import { describe, expect, it } from "vitest";
import { articles } from "@/lib/data";
import { gateNotes, notePosition, pickVaried } from "@/lib/notes";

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

describe("notePosition", () => {
  it("links neighbours within one subject", () => {
    const first = notePosition(articles, "processes-and-threads");
    expect(first).toMatchObject({ number: 1, previous: null });
    expect(first?.next?.slug).toBe("cpu-scheduling");
    expect(notePosition(articles, "file-systems-and-disk-scheduling")?.next).toBeNull();
  });

  it("is null for articles that are not GATE notes", () => {
    expect(notePosition(articles, "fix-full-c-drive-windows-11")).toBeNull();
  });
});

describe("pickVaried", () => {
  it("takes one from each category before repeating any", () => {
    const list = ["a", "a", "b", "a", "c"].map((category, id) => ({ category, id }));
    expect(pickVaried(list, 4).map((item) => item.id)).toEqual([0, 2, 4, 1]);
  });
});
