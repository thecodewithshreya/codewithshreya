import { describe, expect, it } from "vitest";
import { formatPyqText, normalizePyqItems, parsePyqText, pyqTextExample } from "@/lib/pyq-format";
import {
  chapterLabel,
  countByChapter,
  getPyqChapter,
  isCorrect,
  pyqChapterKeys,
  pyqSubjects,
  questionsForSubject,
  sortQuestions,
  type PyqQuestion,
} from "@/lib/pyq-practice";
import { staticPyqQuestions } from "@/lib/pyq-questions";
import { getSubject } from "@/lib/subjects";

describe("pyq chapters", () => {
  it("have unique keys and link only to existing subject pages", () => {
    expect(new Set(pyqChapterKeys).size).toBe(pyqChapterKeys.length);
    expect(new Set(pyqSubjects.map((subject) => subject.slug)).size).toBe(pyqSubjects.length);
    for (const subject of pyqSubjects) {
      if (subject.siteSubject) expect(getSubject(subject.siteSubject), subject.slug).toBeTruthy();
    }
  });

  it("label and look up chapters", () => {
    expect(chapterLabel("operating-systems/deadlock")).toBe("Operating Systems → Deadlock");
    expect(chapterLabel("nope/nothing")).toBe("nope/nothing");
    expect(getPyqChapter("dbms", "normalization")?.chapter.name).toContain("Normalization");
    expect(getPyqChapter("dbms", "missing")).toBeNull();
  });
});

describe("static pyq questions", () => {
  it("are well formed and filed under real chapters", () => {
    expect(new Set(staticPyqQuestions.map((question) => question.id)).size).toBe(staticPyqQuestions.length);

    for (const question of staticPyqQuestions) {
      expect(pyqChapterKeys, question.id).toContain(question.chapter);
      expect(question.paper, question.id).toContain(String(question.year));
      expect(question.explanation, question.id).toBeTruthy();

      if (question.type === "nat") {
        expect(question.range, question.id).toBeDefined();
        expect(question.options, question.id).toEqual([]);
      } else {
        expect(question.answers.length, question.id).toBeGreaterThan(0);
        for (const answer of question.answers) expect(answer, question.id).toBeLessThan(question.options.length);
        if (question.type === "mcq") expect(question.answers, question.id).toHaveLength(1);
      }
    }
  });

  it("survive a round trip through the admin text format", () => {
    const stored = staticPyqQuestions.map(({ id: _id, chapter: _chapter, ...rest }) => rest);
    // The admin form takes at most 100 questions per paste, so check in batches.
    for (let start = 0; start < stored.length; start += 100) {
      const batch = stored.slice(start, start + 100);
      expect(parsePyqText(formatPyqText(batch))).toEqual(batch);
    }
  });
});

describe("parsePyqText", () => {
  it("parses the example shown in the admin form", () => {
    const [nat, msq] = parsePyqText(pyqTextExample);

    expect(nat).toMatchObject({ type: "nat", range: [7, 7], paper: "GATE CSE 2019", year: 2019, marks: 1 });
    expect(nat?.question).toContain("main() {\n  for (int i = 0;");
    expect(msq).toMatchObject({ type: "msq", answers: [0, 2], year: 2024, marks: 2 });
  });

  it("reads ranges and the MSQ flag", () => {
    const [question] = parsePyqText("Q: Probability?\n= 0.32 to 0.34\n@ GATE CSE 2021 Set 2 | 2 marks");
    expect(question).toMatchObject({ type: "nat", range: [0.32, 0.34], year: 2021, marks: 2 });

    const [single] = parsePyqText("Q: Pick\n* a\n- b\n@ GATE CSE 2022 | 1 mark | MSQ");
    expect(single).toMatchObject({ type: "msq", answers: [0] });
  });

  it("rejects incomplete questions with a useful message", () => {
    expect(() => parsePyqText("Q: No source\n* a\n- b")).toThrow(/"@" line/);
    expect(() => parsePyqText("Q: Bad year\n* a\n- b\n@ GATE CSE")).toThrow(/year/);
    expect(() => parsePyqText("Q: None right\n- a\n- b\n@ GATE CSE 2020")).toThrow(/correct option/);
    expect(() => parsePyqText("Q: Both\n* a\n- b\n= 3\n@ GATE CSE 2020")).toThrow(/both/);
    expect(() => parsePyqText("Q: Range\n= 5 to 2\n@ GATE CSE 2020")).toThrow(/low to high/);
    expect(() => parsePyqText("Q: Marks\n= 5\n@ GATE CSE 2020 | 3 marks")).toThrow(/unknown/);
  });
});

describe("normalizePyqItems", () => {
  it("keeps valid stored questions and drops malformed ones", () => {
    const items = normalizePyqItems(
      [
        { type: "mcq", question: "Q", options: ["a", "b"], answers: [1], paper: "GATE CSE 2020", year: 2020, marks: 1 },
        { type: "mcq", question: "Two answers", options: ["a", "b"], answers: [0, 1], paper: "P 2020", year: 2020, marks: 1 },
        { type: "nat", question: "No range", options: [], answers: [], paper: "P 2020", year: 2020, marks: 2 },
        { type: "nat", question: "N", range: [1, 2], paper: "GATE CSE 2020", year: 2020, marks: 2 },
        "junk",
      ],
      "dbms/er-model",
      "set1",
    );

    expect(items.map((item) => item.id)).toEqual(["set1-0", "set1-3"]);
    expect(items[0]?.chapter).toBe("dbms/er-model");
    expect(normalizePyqItems(null, "x", "y")).toEqual([]);
  });
});

describe("answer checking and lists", () => {
  const base = { id: "q", chapter: "dbms/er-model", question: "", paper: "GATE CSE 2020", year: 2020, marks: 1 } as const;
  const msq: PyqQuestion = { ...base, type: "msq", options: ["a", "b", "c"], answers: [0, 2] };
  const nat: PyqQuestion = { ...base, type: "nat", options: [], answers: [], range: [0.32, 0.34] };

  it("needs every MSQ option and nothing extra", () => {
    expect(isCorrect(msq, [2, 0])).toBe(true);
    expect(isCorrect(msq, [0])).toBe(false);
    expect(isCorrect(msq, [0, 1, 2])).toBe(false);
  });

  it("accepts NAT answers inside the range", () => {
    expect(isCorrect(nat, "0.33")).toBe(true);
    expect(isCorrect(nat, " 0.34 ")).toBe(true);
    expect(isCorrect(nat, "0.35")).toBe(false);
    expect(isCorrect(nat, "")).toBe(false);
    expect(isCorrect(nat, "abc")).toBe(false);
  });

  it("sorts newest first and groups by subject and chapter", () => {
    const sorted = sortQuestions(staticPyqQuestions);
    expect(sorted[0]!.year).toBeGreaterThanOrEqual(sorted.at(-1)!.year);
    expect(questionsForSubject(staticPyqQuestions, "dbms").every((q) => q.chapter.startsWith("dbms/"))).toBe(true);
    expect(countByChapter(staticPyqQuestions)["dbms/normalization"]).toBe(
      staticPyqQuestions.filter((q) => q.chapter === "dbms/normalization").length,
    );
    expect(countByChapter(staticPyqQuestions)["dbms/normalization"]).toBeGreaterThan(0);
  });
});
