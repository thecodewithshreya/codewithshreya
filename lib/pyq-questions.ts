import type { PyqQuestion } from "@/lib/pyq-practice";

// Starter set of GATE CSE previous year questions for /pyq/practice.
// The questions are from the official GATE papers; the solutions are our own.
// More questions can be added from the admin page (PYQ practice tab).

export const staticPyqQuestions: PyqQuestion[] = [
  {
    id: "gate-2017-1-growth-order",
    chapter: "algorithms/asymptotic-analysis",
    type: "mcq",
    question:
      "Consider the following functions from positive integers to real numbers:\n10,  √n,  n,  log₂n,  100/n.\nThe CORRECT arrangement of the above functions in increasing order of asymptotic complexity is:",
    options: [
      "100/n, 10, log₂n, √n, n",
      "log₂n, 100/n, 10, √n, n",
      "10, 100/n, √n, log₂n, n",
      "100/n, log₂n, 10, √n, n",
    ],
    answers: [0],
    explanation:
      "100/n shrinks towards 0, so it grows slowest of all. 10 is a constant. Next, log₂n grows without bound but more slowly than any power of n, so log₂n < √n = n^0.5 < n.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2016-1-sort-worst-case",
    chapter: "algorithms/sorting-and-searching",
    type: "mcq",
    question: "The worst case running times of Insertion sort, Merge sort and Quick sort, respectively, are:",
    options: [
      "Θ(n log n), Θ(n log n) and Θ(n²)",
      "Θ(n²), Θ(n²) and Θ(n log n)",
      "Θ(n²), Θ(n log n) and Θ(n log n)",
      "Θ(n²), Θ(n log n) and Θ(n²)",
    ],
    answers: [3],
    explanation:
      "Insertion sort shifts up to i elements for the i-th insertion on reverse-sorted input: Θ(n²). Merge sort always splits in half and merges in linear time: Θ(n log n). Quick sort degrades to Θ(n²) when every pivot is the smallest or largest element.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2015-1-quicksort-recurrence",
    chapter: "algorithms/sorting-and-searching",
    type: "mcq",
    question:
      "Which one of the following is the recurrence equation for the worst case time complexity of the Quicksort algorithm for sorting n (≥ 2) numbers? In the recurrence equations given in the options below, c is a constant.",
    options: [
      "T(n) = 2T(n/2) + cn",
      "T(n) = T(n − 1) + T(0) + cn",
      "T(n) = 2T(n − 2) + cn",
      "T(n) = T(n/2) + cn",
    ],
    answers: [1],
    explanation:
      "In the worst case the pivot ends up at one end, so partitioning (cn work) leaves one part with n − 1 elements and the other empty. That gives T(n) = T(n − 1) + T(0) + cn, which solves to Θ(n²).",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 1,
  },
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
  {
    id: "gate-2014-2-concat-regular",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question:
      "If L1 = {aⁿ | n ≥ 0} and L2 = {bⁿ | n ≥ 0}, consider\n(I) L1 · L2 is a regular language\n(II) L1 · L2 = {aⁿbⁿ | n ≥ 0}\nWhich one of the following is CORRECT?",
    options: ["Only (I)", "Only (II)", "Both (I) and (II)", "Neither (I) nor (II)"],
    answers: [0],
    explanation:
      "L1 · L2 = a*b*, which is regular, so (I) holds. The counts of a and b are chosen independently, so a*b* also contains strings such as aab. It is not {aⁿbⁿ}, and (II) is false.",
    paper: "GATE CSE 2014 Set 2",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2019-fork-loop",
    chapter: "operating-systems/processes-and-threads",
    type: "nat",
    question:
      "The following C program is executed on a Unix/Linux system:\n#include <unistd.h>\nint main() {\n    int i;\n    for (i = 0; i < 10; i++)\n        if (i % 2 == 0) fork();\n    return 0;\n}\nThe total number of child processes created is ______.",
    options: [],
    answers: [],
    range: [31, 31],
    explanation:
      "fork() runs for i = 0, 2, 4, 6 and 8, which is 5 times, and every existing process makes each call. The process count doubles each time: 2⁵ = 32 processes. Excluding the original parent, that is 31 children.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 1,
  },
  {
    id: "gate-2016-1-min-waiting-time",
    chapter: "operating-systems/cpu-scheduling",
    type: "mcq",
    question:
      "Consider an arbitrary set of CPU-bound processes with unequal CPU burst lengths submitted at the same time to a computer system. Which one of the following process scheduling algorithms would minimize the average waiting time in the ready queue?",
    options: [
      "Shortest remaining time first",
      "Round-robin with time quantum less than the shortest CPU burst",
      "Uniform random",
      "Highest priority first with priority proportional to CPU burst length",
    ],
    answers: [0],
    explanation:
      "Running the shortest job first means fewer processes wait behind each long burst, which is provably optimal for average waiting time. With all processes arriving together, SRTF behaves exactly like SJF. Round-robin and longest-first both make short jobs wait.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2018-deadlock-max-k",
    chapter: "operating-systems/deadlock",
    type: "nat",
    question:
      "Consider a system with 3 processes that share 4 instances of the same resource type. Each process can request a maximum of K instances. Resource instances can be requested and released only one at a time. The largest value of K that will always avoid deadlock is ______.",
    options: [],
    answers: [],
    range: [2, 2],
    explanation:
      "The worst case is every process holding K − 1 instances and waiting for one more. Deadlock is impossible if one spare instance is still left then: 3(K − 1) + 1 ≤ 4, so K ≤ 2. With K = 3, the processes could hold 2, 1 and 1 and all wait.",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 1,
  },
  {
    id: "gate-2019-arp",
    chapter: "computer-networks/data-link-layer",
    type: "mcq",
    question:
      "Suppose that in an IP-over-Ethernet network, a machine X wishes to find the MAC address of another machine Y in its subnet. Which one of the following techniques can be used for this?",
    options: [
      "X sends an ARP request packet to the local gateway's IP address which then finds the MAC address of Y and sends to X",
      "X sends an ARP request packet to the local gateway's MAC address which then finds the MAC address of Y and sends to X",
      "X sends an ARP request packet with broadcast MAC address in its local subnet",
      "X sends an ARP request packet with broadcast IP address in its local subnet",
    ],
    answers: [2],
    explanation:
      "Y is on the same subnet, so no gateway is involved. X broadcasts an ARP request in an Ethernet frame addressed to FF:FF:FF:FF:FF:FF that asks who has Y's IP address. Y replies with its MAC address. ARP works at the link layer, so it uses a broadcast MAC address, not a broadcast IP address.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 1,
  },
  {
    id: "gate-2012-bcnf-3nf",
    chapter: "dbms/normalization",
    type: "mcq",
    question: "Which of the following is TRUE?",
    options: [
      "Every relation in 3NF is also in BCNF",
      "A relation R is in 3NF if every non-prime attribute of R is fully functionally dependent on every key of R",
      "Every relation in BCNF is also in 3NF",
      "No relation can be in both BCNF and 3NF",
    ],
    answers: [2],
    explanation:
      "BCNF requires the left side of every non-trivial dependency to be a superkey. That is stricter than 3NF, which also allows a prime attribute on the right, so every BCNF relation is in 3NF. Option B describes 2NF (no partial dependencies), not 3NF, because it says nothing about transitive dependencies.",
    paper: "GATE CSE 2012",
    year: 2012,
    marks: 1,
  },
  {
    id: "gate-2014-1-minimal-cover",
    chapter: "dbms/normalization",
    type: "mcq",
    question:
      "Given the following two statements:\nS1: Every table with two single-valued attributes is in 1NF, 2NF, 3NF and BCNF.\nS2: AB → C, D → E, E → C is a minimal cover for the set of functional dependencies AB → C, D → E, AB → E, E → C.\nWhich one of the following is CORRECT?",
    options: ["S1 is TRUE and S2 is FALSE", "Both S1 and S2 are TRUE", "S1 is FALSE and S2 is TRUE", "Both S1 and S2 are FALSE"],
    answers: [0],
    explanation:
      "S1: in a two-attribute relation, any non-trivial dependency A → B makes A a key, so it is in BCNF and therefore in every lower form. S2: under the proposed cover the closure of AB is just {A, B, C}. AB → E can no longer be derived, so the cover is not equivalent and S2 is false.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2019-xor-identity",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question: "Which one of the following is NOT a valid identity?",
    options: [
      "(x ⊕ y) ⊕ z = x ⊕ (y ⊕ z)",
      "(x + y) ⊕ z = x ⊕ (y + z)",
      "x ⊕ y = x + y, if xy = 0",
      "x ⊕ y = (xy + x′y′)′",
    ],
    answers: [1],
    explanation:
      "Try x = 1, y = 1, z = 0. The left side is (1 + 1) ⊕ 0 = 1, but the right side is 1 ⊕ (1 + 0) = 0. The others hold: XOR is associative, XOR equals OR when both inputs are never 1 together, and XOR is the complement of XNOR (xy + x′y′).",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 1,
  },
];
