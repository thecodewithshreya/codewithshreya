import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: data-structures.
// The questions are from the official GATE papers; the solutions are our own.

export const dataStructuresQuestions: PyqQuestion[] = [
  {
    id: "gate-2016-1-array-queue",
    chapter: "data-structures/stacks-and-queues",
    type: "mcq",
    question:
      "A queue is implemented using an array such that ENQUEUE and DEQUEUE operations are performed efficiently. Which one of the following statements is CORRECT (n refers to the number of items in the queue)?",
    options: [
      "Both operations can be performed in O(1) time",
      "At most one operation can be performed in O(1) time but the worst case time for the other operation will be Ω(n)",
      "The worst case time complexity for both operations will be Ω(n)",
      "Worst case time complexity for both operations will be Ω(log n)",
    ],
    answers: [0],
    explanation:
      "Use the array as a circular buffer with front and rear indices. ENQUEUE writes at rear and advances it modulo the size, and DEQUEUE reads at front and advances it. Nothing is shifted, so both are O(1).",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2015-1-binary-tree-height",
    chapter: "data-structures/trees",
    type: "mcq",
    question:
      "The height of a tree is the length of the longest root-to-leaf path in it. The maximum and minimum number of nodes in a binary tree of height 5 are:",
    options: ["63 and 6, respectively", "64 and 5, respectively", "32 and 6, respectively", "31 and 5, respectively"],
    answers: [0],
    explanation:
      "Height 5 means 6 levels (0 to 5). The maximum is a full tree: 2⁶ − 1 = 63 nodes. The minimum is a single chain from the root down to depth 5: 6 nodes.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-1-hash-chaining",
    chapter: "data-structures/hashing",
    type: "mcq",
    question:
      "Consider a hash table with 9 slots. The hash function is h(k) = k mod 9. The collisions are resolved by chaining. The following 9 keys are inserted in the order: 5, 28, 19, 15, 20, 33, 12, 17, 10. The maximum, minimum, and average chain lengths in the hash table, respectively, are:",
    options: ["3, 0, and 1", "3, 3, and 3", "4, 0, and 1", "3, 0, and 2"],
    answers: [0],
    explanation:
      "The slots are 5→5, 28→1, 19→1, 15→6, 20→2, 33→6, 12→3, 17→8 and 10→1. Slot 1 holds three keys (28, 19, 10), so the longest chain is 3. Slots 0, 4 and 7 stay empty, so the shortest is 0. The average is 9 keys / 9 slots = 1.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
];
