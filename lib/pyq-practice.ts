// Topic-wise practice of GATE CSE previous year questions (/pyq/practice).
// The chapter list is ours; questions come from lib/pyq-questions.ts (static)
// and the DynamicPyqQuestionSet table (added through the admin page).

export type PyqQuestionType = "mcq" | "msq" | "nat";

export type PyqQuestion = {
  // Stable id, used to remember progress in the browser.
  id: string;
  // "<subject slug>/<chapter slug>", one of pyqSubjects below.
  chapter: string;
  type: PyqQuestionType;
  question: string;
  // Empty for numerical answer (NAT) questions.
  options: string[];
  // Indices of the correct options (one for MCQ, one or more for MSQ).
  answers: number[];
  // Accepted range for NAT answers, inclusive.
  range?: [number, number];
  explanation?: string;
  // Paper label, such as "GATE CSE 2019" or "GATE CSE 2021 Set 1".
  paper: string;
  year: number;
  marks: 1 | 2;
};

export type PyqChapter = { slug: string; name: string };

export type PyqSubject = {
  slug: string;
  name: string;
  // The matching subject hub in lib/subjects.ts, if there is one.
  siteSubject?: string;
  chapters: PyqChapter[];
};

export const pyqSubjects: PyqSubject[] = [
  {
    slug: "algorithms",
    name: "Algorithms",
    siteSubject: "data-structures-and-algorithms",
    chapters: [
      { slug: "asymptotic-analysis", name: "Asymptotic Analysis" },
      { slug: "recurrences", name: "Recurrence Relations" },
      { slug: "divide-and-conquer", name: "Divide and Conquer" },
      { slug: "sorting-and-searching", name: "Sorting and Searching" },
      { slug: "greedy", name: "Greedy Algorithms" },
      { slug: "dynamic-programming", name: "Dynamic Programming" },
      { slug: "graph-algorithms", name: "Graph Algorithms" },
    ],
  },
  {
    slug: "data-structures",
    name: "Data Structures",
    siteSubject: "data-structures-and-algorithms",
    chapters: [
      { slug: "stacks-and-queues", name: "Stacks and Queues" },
      { slug: "linked-lists", name: "Linked Lists" },
      { slug: "trees", name: "Binary Trees" },
      { slug: "binary-search-trees", name: "Binary Search Trees and AVL Trees" },
      { slug: "heaps", name: "Heaps" },
      { slug: "hashing", name: "Hashing" },
    ],
  },
  {
    slug: "c-programming",
    name: "C Programming",
    chapters: [
      { slug: "basics-and-loops", name: "Operators, Loops and Control Flow" },
      { slug: "functions-and-recursion", name: "Functions and Recursion" },
      { slug: "pointers-and-arrays", name: "Pointers and Arrays" },
      { slug: "storage-classes", name: "Storage Classes and Scope" },
    ],
  },
  {
    slug: "theory-of-computation",
    name: "Theory of Computation",
    siteSubject: "theory-of-computation",
    chapters: [
      { slug: "regular-languages", name: "Regular Languages and Finite Automata" },
      { slug: "context-free-languages", name: "Context-Free Languages and PDA" },
      { slug: "turing-machines", name: "Turing Machines and Decidability" },
    ],
  },
  {
    slug: "compiler-design",
    name: "Compiler Design",
    chapters: [
      { slug: "lexical-analysis", name: "Lexical Analysis" },
      { slug: "parsing", name: "Parsing" },
      { slug: "syntax-directed-translation", name: "Syntax-Directed Translation" },
      { slug: "code-generation", name: "Intermediate Code and Optimization" },
      { slug: "runtime-environments", name: "Runtime Environments" },
    ],
  },
  {
    slug: "operating-systems",
    name: "Operating Systems",
    siteSubject: "operating-systems",
    chapters: [
      { slug: "processes-and-threads", name: "Processes and Threads" },
      { slug: "cpu-scheduling", name: "CPU Scheduling" },
      { slug: "synchronization", name: "Process Synchronization" },
      { slug: "deadlock", name: "Deadlock" },
      { slug: "memory-management", name: "Memory Management and Paging" },
      { slug: "file-systems-and-disks", name: "File Systems and Disk Scheduling" },
    ],
  },
  {
    slug: "computer-networks",
    name: "Computer Networks",
    siteSubject: "computer-networks",
    chapters: [
      { slug: "data-link-layer", name: "Data Link Layer and MAC" },
      { slug: "ip-addressing", name: "IP Addressing and Subnetting" },
      { slug: "routing", name: "Routing" },
      { slug: "transport-layer", name: "TCP, UDP and Congestion Control" },
      { slug: "application-layer", name: "Application Layer" },
    ],
  },
  {
    slug: "computer-organization",
    name: "Computer Organization and Architecture",
    siteSubject: "computer-organization-and-architecture",
    chapters: [
      { slug: "instructions-and-addressing", name: "Instructions and Addressing Modes" },
      { slug: "pipelining", name: "Pipelining" },
      { slug: "cache-memory", name: "Cache Memory" },
      { slug: "io-and-dma", name: "I/O, Interrupts and DMA" },
    ],
  },
  {
    slug: "dbms",
    name: "Database Management Systems",
    siteSubject: "dbms",
    chapters: [
      { slug: "er-model", name: "ER Model" },
      { slug: "relational-algebra-and-sql", name: "Relational Algebra and SQL" },
      { slug: "normalization", name: "Functional Dependencies and Normalization" },
      { slug: "transactions", name: "Transactions and Concurrency Control" },
      { slug: "indexing", name: "File Organization and Indexing" },
    ],
  },
  {
    slug: "digital-logic",
    name: "Digital Logic",
    siteSubject: "digital-logic",
    chapters: [
      { slug: "boolean-algebra", name: "Boolean Algebra and Logic Gates" },
      { slug: "minimization", name: "K-Maps and Minimization" },
      { slug: "combinational-circuits", name: "Combinational Circuits" },
      { slug: "sequential-circuits", name: "Sequential Circuits and Counters" },
      { slug: "number-systems", name: "Number Systems and Complements" },
      { slug: "computer-arithmetic", name: "Fixed and Floating Point Arithmetic" },
    ],
  },
  {
    slug: "discrete-mathematics",
    name: "Discrete Mathematics",
    chapters: [
      { slug: "logic", name: "Propositional and First-Order Logic" },
      { slug: "sets-and-relations", name: "Sets, Relations and Functions" },
      { slug: "combinatorics", name: "Combinatorics" },
      { slug: "graph-theory", name: "Graph Theory" },
      { slug: "groups-and-lattices", name: "Groups and Lattices" },
    ],
  },
  {
    slug: "engineering-mathematics",
    name: "Engineering Mathematics",
    chapters: [
      { slug: "linear-algebra", name: "Linear Algebra" },
      { slug: "probability", name: "Probability and Statistics" },
      { slug: "calculus", name: "Calculus" },
    ],
  },
  {
    slug: "general-aptitude",
    name: "General Aptitude",
    chapters: [
      { slug: "verbal-ability", name: "Verbal Ability" },
      { slug: "numerical-ability", name: "Numerical Ability" },
    ],
  },
];

export const pyqChapterKeys = pyqSubjects.flatMap((subject) =>
  subject.chapters.map((chapter) => `${subject.slug}/${chapter.slug}`),
);

export function getPyqSubject(slug: string) {
  return pyqSubjects.find((subject) => subject.slug === slug);
}

export function getPyqChapter(subjectSlug: string, chapterSlug: string) {
  const subject = getPyqSubject(subjectSlug);
  const chapter = subject?.chapters.find((item) => item.slug === chapterSlug);
  return subject && chapter ? { subject, chapter } : null;
}

// "operating-systems/deadlock" → "Operating Systems → Deadlock"
export function chapterLabel(key: string) {
  const [subjectSlug, chapterSlug] = key.split("/");
  const found = getPyqChapter(subjectSlug ?? "", chapterSlug ?? "");
  return found ? `${found.subject.name} → ${found.chapter.name}` : key;
}

export function practiceHref(subjectSlug: string, chapterSlug?: string) {
  return chapterSlug ? `/pyq/practice/${subjectSlug}/${chapterSlug}` : `/pyq/practice/${subjectSlug}`;
}

export function questionsForSubject(questions: PyqQuestion[], subjectSlug: string) {
  return questions.filter((question) => question.chapter.startsWith(`${subjectSlug}/`));
}

export function questionsForChapter(questions: PyqQuestion[], subjectSlug: string, chapterSlug: string) {
  const key = `${subjectSlug}/${chapterSlug}`;
  return questions.filter((question) => question.chapter === key);
}

// Newest paper first, then 1-mark before 2-mark questions.
export function sortQuestions(questions: PyqQuestion[]) {
  return [...questions].sort((a, b) => b.year - a.year || a.marks - b.marks);
}

export function countByChapter(questions: PyqQuestion[]) {
  const counts: Record<string, number> = {};
  for (const question of questions) counts[question.chapter] = (counts[question.chapter] ?? 0) + 1;
  return counts;
}

// Whether a submitted answer is right. `response` is the chosen option indices
// for MCQ/MSQ, or the typed number for NAT.
export function isCorrect(question: PyqQuestion, response: number[] | string) {
  if (question.type === "nat") {
    if (typeof response !== "string" || !question.range || !response.trim()) return false;
    const value = Number(response.trim());
    return Number.isFinite(value) && value >= question.range[0] && value <= question.range[1];
  }

  if (!Array.isArray(response)) return false;
  const chosen = [...new Set(response)].sort((a, b) => a - b);
  const expected = [...question.answers].sort((a, b) => a - b);
  return chosen.length === expected.length && chosen.every((value, index) => value === expected[index]);
}

export function formatRange(range: [number, number]) {
  return range[0] === range[1] ? String(range[0]) : `${range[0]} to ${range[1]}`;
}
