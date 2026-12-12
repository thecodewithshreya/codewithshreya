import type { PyqQuestion, PyqQuestionType } from "@/lib/pyq-practice";

// A previous year question as stored in DynamicPyqQuestionSet.items; the row
// supplies the chapter and the id prefix.
export type StoredPyqQuestion = Omit<PyqQuestion, "id" | "chapter">;

export const pyqTextExample = `Q: Consider the C program below. How many child processes are created?
main() {
  for (int i = 0; i < 3; i++) fork();
}
= 7
> Each fork doubles the number of processes: 2^3 = 8 in total, so 7 children.
@ GATE CSE 2019 | 1 mark

Q: Which of these are true? (several * means more than one correct option)
* First correct option
- Wrong option
* Second correct option
- Another wrong option
> Why the answer is right.
@ GATE CSE 2024 Set 1 | 2 marks`;

const maxQuestions = 100;
const maxOptions = 6;

// Admin text format, one block per question separated by blank lines:
//   Q: question text; following lines without a prefix continue it, keeping
//      their line breaks and indentation, so short code listings work
//   - wrong option
//   * correct option (two or more make it a multiple select question)
//   = numerical answer, such as "= 31" or "= 0.32 to 0.34" (instead of options)
//   > explanation, the solution shown after answering
//   @ paper | marks, such as "@ GATE CSE 2021 Set 1 | 2 marks"; add "| MSQ" to
//     mark a multiple select question that has only one correct option
export function parsePyqText(text: string): StoredPyqQuestion[] {
  const blocks = text
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.replace(/^\n+|\s+$/g, ""))
    .filter((block) => block.trim());

  if (blocks.length > maxQuestions) {
    throw new Error(`Add at most ${maxQuestions} questions at a time.`);
  }

  return blocks.map((block, index) => parseBlock(block, index + 1));
}

export function formatPyqText(questions: StoredPyqQuestion[]) {
  return questions
    .map((item) => {
      const meta = [item.paper, `${item.marks} mark${item.marks === 1 ? "" : "s"}`];
      if (item.type === "msq" && item.answers.length === 1) meta.push("MSQ");

      return [
        `Q: ${item.question}`,
        ...(item.type === "nat" && item.range
          ? [`= ${item.range[0] === item.range[1] ? item.range[0] : `${item.range[0]} to ${item.range[1]}`}`]
          : item.options.map((option, index) => `${item.answers.includes(index) ? "*" : "-"} ${option}`)),
        ...(item.explanation ? [`> ${item.explanation}`] : []),
        `@ ${meta.join(" | ")}`,
      ].join("\n");
    })
    .join("\n\n");
}

// Reads questions stored as JSON, dropping anything malformed.
export function normalizePyqItems(value: unknown, chapter: string, idPrefix: string): PyqQuestion[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item, index) => {
    if (!item || typeof item !== "object") return [];
    const raw = item as Record<string, unknown>;
    const type = raw.type;
    const options = Array.isArray(raw.options) ? raw.options.filter((option) => typeof option === "string") : [];
    const answers = Array.isArray(raw.answers)
      ? raw.answers.filter((answer): answer is number => Number.isInteger(answer) && answer >= 0 && answer < options.length)
      : [];
    const range =
      Array.isArray(raw.range) && raw.range.length === 2 && raw.range.every((value) => typeof value === "number")
        ? ([raw.range[0], raw.range[1]] as [number, number])
        : undefined;

    if (
      (type !== "mcq" && type !== "msq" && type !== "nat") ||
      typeof raw.question !== "string" ||
      typeof raw.paper !== "string" ||
      typeof raw.year !== "number" ||
      (raw.marks !== 1 && raw.marks !== 2) ||
      (type === "nat" ? !range : options.length < 2 || answers.length === 0) ||
      (type === "mcq" && answers.length !== 1)
    ) {
      return [];
    }

    return [
      {
        id: `${idPrefix}-${index}`,
        chapter,
        type,
        question: raw.question,
        options: type === "nat" ? [] : options,
        answers: type === "nat" ? [] : answers,
        ...(type === "nat" ? { range } : {}),
        ...(typeof raw.explanation === "string" && raw.explanation ? { explanation: raw.explanation } : {}),
        paper: raw.paper,
        year: raw.year,
        marks: raw.marks,
      },
    ];
  });
}

function parseBlock(block: string, number: number): StoredPyqQuestion {
  const questionLines: string[] = [];
  const options: string[] = [];
  const answers: number[] = [];
  const explanationLines: string[] = [];
  let natAnswer: string | undefined;
  let meta: string | undefined;
  let section: "question" | "options" | "explanation" = "question";

  for (const rawLine of block.split("\n")) {
    const line = rawLine.trim();

    if (/^q:/i.test(line)) {
      questionLines.push(line.slice(2).trim());
      section = "question";
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      if (line.startsWith("* ")) answers.push(options.length);
      options.push(line.slice(2).trim().slice(0, 400));
      section = "options";
    } else if (line.startsWith("=")) {
      natAnswer = line.slice(1).trim();
      section = "options";
    } else if (line.startsWith(">")) {
      explanationLines.push(line.slice(1).trim());
      section = "explanation";
    } else if (line.startsWith("@")) {
      meta = line.slice(1).trim();
    } else if (section === "question") {
      // Keep indentation and line breaks so code listings stay readable.
      questionLines.push(rawLine.trimEnd());
    } else if (section === "explanation") {
      explanationLines.push(line);
    } else if (line) {
      throw new Error(`Question ${number}: options must start with "- " or "* ".`);
    }
  }

  const question = questionLines.join("\n").trim().slice(0, 2000);
  const explanation = explanationLines.join(" ").trim().slice(0, 3000);

  if (!question) throw new Error(`Question ${number} is missing its "Q:" line.`);
  if (!meta) throw new Error(`Question ${number} needs an "@" line with the paper, such as "@ GATE CSE 2019 | 1 mark".`);

  const { paper, year, marks, msq } = parseMeta(meta, number);
  const common = {
    question,
    ...(explanation ? { explanation } : {}),
    paper,
    year,
    marks,
  };

  if (natAnswer !== undefined) {
    if (options.length) throw new Error(`Question ${number} has both options and a numerical "=" answer.`);
    return { ...common, type: "nat", options: [], answers: [], range: parseRange(natAnswer, number) };
  }

  if (options.length < 2) throw new Error(`Question ${number} needs at least two options or an "=" answer.`);
  if (options.length > maxOptions) throw new Error(`Question ${number} can have at most ${maxOptions} options.`);
  if (!answers.length) throw new Error(`Question ${number} needs a correct option marked with "* ".`);

  const type: PyqQuestionType = msq || answers.length > 1 ? "msq" : "mcq";
  return { ...common, type, options, answers };
}

function parseMeta(meta: string, number: number) {
  const [paperPart = "", ...rest] = meta.split("|").map((part) => part.trim());
  const paper = paperPart.slice(0, 80);
  const year = Number(paper.match(/\b(19|20)\d{2}\b/)?.[0]);
  let marks: 1 | 2 = 1;
  let msq = false;

  if (!paper || !Number.isFinite(year)) {
    throw new Error(`Question ${number}: the "@" line must name the paper with its year, such as "GATE CSE 2019".`);
  }

  for (const part of rest) {
    const markMatch = part.match(/^([12])\s*marks?$/i);
    if (markMatch) marks = Number(markMatch[1]) as 1 | 2;
    else if (/^msq$/i.test(part)) msq = true;
    else throw new Error(`Question ${number}: unknown "@" detail "${part}". Use "1 mark", "2 marks" or "MSQ".`);
  }

  return { paper, year, marks, msq };
}

function parseRange(value: string, number: number): [number, number] {
  const parts = value.split(/\s*(?:to|\.\.|–)\s*/i).map((part) => Number(part));

  if (parts.length > 2 || !parts.length || !parts.every(Number.isFinite) || value.trim() === "") {
    throw new Error(`Question ${number}: write the numerical answer as "= 31" or "= 0.32 to 0.34".`);
  }

  const low = parts[0]!;
  const high = parts[1] ?? low;
  if (high < low) throw new Error(`Question ${number}: the answer range must go from low to high.`);
  return [low, high];
}
