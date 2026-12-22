// Short questions for the home page hero. Each one has a tempting wrong answer
// and links to the note that explains it.
export type HeroPuzzle = {
  subject: string;
  question: string;
  code?: string;
  options: string[];
  answer: string;
  why: string;
  noteSlug: string;
};

export const heroPuzzles: HeroPuzzle[] = [
  {
    subject: "Operating Systems",
    question: "How many times does this program print hi?",
    code: 'fork();\nfork();\nfork();\nprintf("hi\\n");',
    options: ["1", "3", "4", "8"],
    answer: "8",
    why: "Every fork() doubles the number of processes: 1, 2, 4, then 8. Each one prints once.",
    noteSlug: "processes-and-threads",
  },
  {
    subject: "Algorithms",
    question: "Coins are worth 1, 3 and 4. What is the fewest coins that make exactly 6?",
    options: ["2", "3", "4", "6"],
    answer: "2",
    why: "3 + 3 needs two coins. Taking the largest coin first gives 4 + 1 + 1, which is three.",
    noteSlug: "greedy-algorithms",
  },
  {
    subject: "Algorithms",
    question: "What is the time complexity of f(n)?",
    code: "int f(int n) {\n  if (n <= 1) return 1;\n  return 2 * f(n / 2);\n}",
    options: ["O(log n)", "O(n)", "O(n log n)", "O(2^n)"],
    answer: "O(log n)",
    why: "2 * f(n / 2) makes one call, not two. The input halves each time, so there are about log n calls.",
    noteSlug: "recurrence-relations",
  },
  {
    subject: "Operating Systems",
    question: "Two threads each run count++ three times with no lock. count starts at 0. What is the smallest possible final value?",
    options: ["1", "2", "3", "6"],
    answer: "2",
    why: "count++ is a load, an add and a store, so updates can be lost. The worst order leaves just 2.",
    noteSlug: "process-synchronization",
  },
];
