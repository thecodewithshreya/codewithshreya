// Request parsing and prompts for the AI features. Kept free of network code
// so it can be unit tested.

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

const fail = (error: string) => ({ ok: false as const, error });

function text(payload: Record<string, unknown>, key: string, max: number, required = false) {
  const value = payload[key];
  if (value === undefined || value === null || value === "") {
    return required ? null : "";
  }
  if (typeof value !== "string" || value.length > max) return null;
  return value.trim();
}

function asObject(payload: unknown) {
  return payload && typeof payload === "object" && !Array.isArray(payload)
    ? (payload as Record<string, unknown>)
    : null;
}

const formattingRules =
  "Format with short paragraphs, `inline code`, fenced code blocks and - bullet lists where they help. " +
  "Use ## headings only if the answer is long. Do not use HTML or images.";

// ---------- Explain a quiz or PYQ answer ----------

export type ExplainRequest = {
  question: string;
  options: string[];
  correct: string;
  chosen: string;
  explanation: string;
  source: string;
};

export function parseExplainRequest(payload: unknown): Parsed<ExplainRequest> {
  const body = asObject(payload);
  if (!body) return fail("Invalid request body.");

  const question = text(body, "question", 4000, true);
  const correct = text(body, "correct", 1000, true);
  const chosen = text(body, "chosen", 1000);
  const explanation = text(body, "explanation", 6000);
  const source = text(body, "source", 200);
  const options = body.options ?? [];

  if (!question || !correct) return fail("The question and its answer are required.");
  if (chosen === null || explanation === null || source === null) return fail("A field is too long.");
  if (
    !Array.isArray(options) ||
    options.length > 10 ||
    !options.every((option) => typeof option === "string" && option.length <= 1000)
  ) {
    return fail("Invalid options.");
  }

  return { ok: true, value: { question, options: options as string[], correct, chosen, explanation, source } };
}

export const explainSystem = `You are a patient computer science tutor on CodeWithShreya, a site for GATE CSE aspirants and students preparing for software job interviews.
A student has just answered a practice question. Help them understand it.
- If their answer was wrong, start by naming the specific misconception that leads to their choice, then show the correct reasoning step by step.
- If they got it right or gave no answer, explain the reasoning step by step and why each tempting wrong option fails.
- Work through numbers and code explicitly. Keep it under about 250 words.
- End with one short tip for spotting this kind of question in an exam.
- The provided answer key is correct; never argue with it.
${formattingRules}`;

export function explainPrompt(request: ExplainRequest) {
  const options = request.options.length
    ? request.options.map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`).join("\n")
    : "(numerical answer, no options)";

  return [
    request.source ? `Source: ${request.source}` : "",
    `Question:\n${request.question}`,
    `Options:\n${options}`,
    `Correct answer: ${request.correct}`,
    request.chosen ? `The student answered: ${request.chosen}` : "The student did not answer and asked for the solution.",
    request.explanation ? `Official explanation (may be brief):\n${request.explanation}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

// ---------- Explain a compiler error ----------

export const compilerLanguages = ["python", "csharp", "javascript", "java", "cpp"] as const;
const compilerLanguageNames: Record<(typeof compilerLanguages)[number], string> = {
  python: "Python 3",
  csharp: "C#",
  javascript: "JavaScript (Node.js)",
  java: "Java",
  cpp: "C++",
};

export type CompilerHelpRequest = {
  language: (typeof compilerLanguages)[number];
  code: string;
  input: string;
  output: string;
};

export function parseCompilerHelpRequest(payload: unknown): Parsed<CompilerHelpRequest> {
  const body = asObject(payload);
  if (!body) return fail("Invalid request body.");

  const language = body.language;
  if (typeof language !== "string" || !compilerLanguages.includes(language as CompilerHelpRequest["language"])) {
    return fail("Unsupported compiler language.");
  }

  const code = text(body, "code", 20_000, true);
  const input = text(body, "input", 5000);
  const output = text(body, "output", 8000);
  if (!code) return fail("Code cannot be empty or longer than 20,000 characters.");
  if (input === null || output === null) return fail("Input or output is too long.");

  return { ok: true, value: { language: language as CompilerHelpRequest["language"], code, input, output } };
}

export const compilerSystem = `You are a friendly programming mentor inside the CodeWithShreya online compiler. Students are beginners to intermediate.
Given their code, the program input and the output or error, explain:
1. What went wrong, in plain words, pointing to the exact line.
2. Why it happens (the underlying concept).
3. The fix, as a short corrected snippet of only the lines that change.
If the output looks correct, say so and suggest one improvement instead. Keep it under about 250 words.
Code runs on Judge0 with stdin; there is no file system or network.
${formattingRules}`;

export function compilerPrompt(request: CompilerHelpRequest) {
  return [
    `Language: ${compilerLanguageNames[request.language]}`,
    `Code:\n\`\`\`\n${request.code}\n\`\`\``,
    request.input ? `Program input (stdin):\n\`\`\`\n${request.input}\n\`\`\`` : "Program input: (empty)",
    `Output or error:\n\`\`\`\n${request.output || "(no output)"}\n\`\`\``,
  ].join("\n\n");
}

// ---------- Admin drafting ----------

export const draftKinds = ["article", "quiz"] as const;
export type DraftRequest = { kind: (typeof draftKinds)[number]; title: string; notes: string };

export function parseDraftRequest(payload: unknown): Parsed<DraftRequest> {
  const body = asObject(payload);
  if (!body) return fail("Invalid request body.");

  const kind = draftKinds.find((item) => item === body.kind);
  const title = text(body, "title", 200, true);
  const notes = text(body, "notes", 4000);
  if (!kind) return fail("Unknown draft type.");
  if (!title) return fail("Enter a title or topic first.");
  if (notes === null) return fail("Notes are too long.");

  return { ok: true, value: { kind, title, notes } };
}

export const articleDraftSystem = `You draft blog articles for CodeWithShreya, a computer science learning site for GATE CSE aspirants and job seekers. The site owner will edit your draft before publishing.
Editorial standards:
- Open within the first 100 words with a concrete problem, surprising output, or interview question; no dictionary definitions or "In today's world" openings.
- Structure (skip what adds nothing): problem, mental model, one small running example reused throughout, core mechanism, worked example or code, edge cases, common mistakes, a quick check, practical summary.
- Direct, conversational technical prose; paragraphs of one to four sentences; define jargon at first use; no hype words such as "ultimate".
- Code must be correct and consistent across snippets. Never invent citations.
Output only the article body (no title line, no front matter) in this markdown subset:
## and ### headings, paragraphs, **bold**, \`code\`, [text](https://...) links, - and 1. lists, > callouts, | tables | with a header row, and fenced code blocks with a language.
Include exactly one quiz near the end as a fenced block that starts with \`\`\`quiz and uses this format, with 3 questions separated by blank lines:
Q: question
- wrong option
* correct option
- wrong option
> one-line explanation
Aim for 900-1400 words.`;

export const quizDraftSystem = `You write practice quizzes for CodeWithShreya, a computer science site for GATE CSE aspirants and interview preparation. The site owner will review them.
Write 10 multiple-choice questions that test understanding rather than memorisation, from easy to hard, each with exactly 4 options and one correct answer. Vary the position of the correct option.
Output only the questions in this exact plain-text format, separated by one blank line, and nothing else:
Q: question text
- wrong option
* correct option
- wrong option
- wrong option
> one or two sentence explanation of why the answer is correct
Do not add an @ source line; these are original questions, not past exam questions.`;

export function draftPrompt(request: DraftRequest) {
  return [
    request.kind === "article" ? `Article title: ${request.title}` : `Quiz topic: ${request.title}`,
    request.notes ? `Notes from the site owner:\n${request.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
