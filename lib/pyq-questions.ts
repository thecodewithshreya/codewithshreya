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

  // ---- Digital Logic: Boolean algebra and logic gates ----
  {
    id: "gate-2016-1-hash-operator",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question:
      "Consider the Boolean operator # with the following properties: x # 0 = x, x # 1 = x′, x # x = 0 and x # x′ = 1. Then x # y is equivalent to",
    options: ["xy′ + x′y", "xy′ + x′y′", "x′y + xy", "xy + x′y′"],
    answers: [0],
    explanation:
      "Read the rules as a truth table: the result equals x when y = 0 and equals x′ when y = 1, and it is 0 when the inputs match and 1 when they differ. That is exclusive OR, x ⊕ y = xy′ + x′y.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2015-1-not-equal-operator",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question:
      "The binary operator ≠ is defined by the truth table: 0 ≠ 0 = 0, 0 ≠ 1 = 1, 1 ≠ 0 = 1, 1 ≠ 1 = 0. Which one of the following is true about the binary operator ≠?",
    options: [
      "Both commutative and associative",
      "Commutative but not associative",
      "Not commutative but associative",
      "Neither commutative nor associative",
    ],
    answers: [0],
    explanation:
      "The table is exactly XOR. XOR is commutative (p ⊕ q = q ⊕ p, the table is symmetric) and associative: (p ⊕ q) ⊕ r and p ⊕ (q ⊕ r) are both 1 exactly when an odd number of the three inputs are 1.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2013-xnor",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question: "Which one of the following expressions does NOT represent exclusive NOR of x and y?",
    options: ["xy + x′y′", "x ⊕ y′", "x′ ⊕ y", "x′ ⊕ y′"],
    answers: [3],
    explanation:
      "XNOR is 1 when x and y are equal: xy + x′y′. Complementing exactly one input of an XOR turns it into XNOR, so x ⊕ y′ and x′ ⊕ y are both XNOR. Complementing both inputs cancels out: x′ ⊕ y′ = x ⊕ y, which is XOR, not XNOR.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 1,
  },
  {
    id: "gate-2014-3-self-dual-count",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question:
      "The dual of a Boolean function F(x1, x2, …, xn, +, ·, ′), written as F^D, is the same expression as that of F with + and · swapped. F is said to be self-dual if F = F^D. The number of self-dual functions with n Boolean variables is",
    options: ["2^n", "2^(n−1)", "2^(2^n)", "2^(2^(n−1))"],
    answers: [3],
    explanation:
      "F is self-dual exactly when F(x′1, …, x′n) = F′(x1, …, xn), so the value of F on an input decides its value on the complementary input. The 2^n inputs form 2^(n−1) complementary pairs, and F can be chosen freely on one member of each pair: 2^(2^(n−1)) functions.",
    paper: "GATE CSE 2014 Set 3",
    year: 2014,
    marks: 1,
  },

  // ---- Digital Logic: K-maps and minimization ----
  {
    id: "gate-2014-1-minimal-sop",
    chapter: "digital-logic/minimization",
    type: "mcq",
    question: "Consider the following Boolean expression for F: F(P, Q, R, S) = PQ + P′QR + P′QR′S. The minimal sum-of-products form of F is",
    options: ["PQ + QR + QS", "P + Q + R + S", "P′ + Q′ + R′ + S′", "P′R + P′R′S + P"],
    answers: [0],
    explanation:
      "Factor out Q: F = Q(P + P′R + P′R′S). Using a + a′b = a + b twice, P + P′R = P + R, and P + R + P′R′S = P + R + S. So F = Q(P + R + S) = PQ + QR + QS.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2015-2-minterm-count",
    chapter: "digital-logic/minimization",
    type: "nat",
    question: "The number of min-terms after minimizing the following Boolean expression is ______.\n[D′ + AB′ + A′C + AC′D + A′C′D]′",
    options: [],
    answers: [],
    range: [1, 1],
    explanation:
      "Simplify inside the brackets first. AC′D + A′C′D = C′D, and D′ + C′D = D′ + C′. Then C′ + A′C = C′ + A′, and A′ + AB′ = A′ + B′. The inside is A′ + B′ + C′ + D′ = (ABCD)′, so its complement is ABCD: a single minterm.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2018-essential-prime-implicants",
    chapter: "digital-logic/minimization",
    type: "nat",
    question:
      "Consider the minterm list form of a Boolean function F given below.\nF(P, Q, R, S) = Σm(0, 2, 5, 7, 9, 11) + d(3, 8, 10, 12, 14)\nHere, m denotes a minterm and d denotes a don't care term. The number of essential prime implicants of the function F is ______.",
    options: [],
    answers: [],
    range: [3, 3],
    explanation:
      "Find, for each minterm, the prime implicants that cover it. m0 is covered only by Q′S′ (0, 2, 8, 10). m5 is covered only by P′QS (5, 7), since 1, 4, 13 and 15 are not available. m9 is covered only by PQ′ (8, 9, 10, 11), since 1 and 13 are not available. These three are essential, and together they also cover m2, m7 and m11. Answer: 3.",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 1,
  },

  // ---- Digital Logic: combinational circuits ----
  {
    id: "gate-2020-mux-select-lines",
    chapter: "digital-logic/combinational-circuits",
    type: "nat",
    question:
      "A multiplexer is placed between a group of 32 registers and an accumulator to regulate data movement such that at any given point in time the content of only one register will move to the accumulator. The minimum number of select lines needed for the multiplexer is ______.",
    options: [],
    answers: [],
    range: [5, 5],
    explanation: "Choosing one of 32 inputs needs log₂32 = 5 select lines.",
    paper: "GATE CSE 2020",
    year: 2020,
    marks: 1,
  },
  {
    id: "gate-2020-decoder-ram",
    chapter: "digital-logic/combinational-circuits",
    type: "nat",
    question:
      "If there are m input lines and n output lines for a decoder that is used to uniquely address a byte addressable 1 KB RAM, then the minimum value of m + n is ______.",
    options: [],
    answers: [],
    range: [1034, 1034],
    explanation:
      "1 KB = 2^10 bytes, so 10 address bits must select one of 1024 locations. The decoder has m = 10 inputs and n = 2^10 = 1024 outputs, giving m + n = 1034.",
    paper: "GATE CSE 2020",
    year: 2020,
    marks: 1,
  },
  {
    id: "gate-2016-1-carry-lookahead",
    chapter: "digital-logic/combinational-circuits",
    type: "mcq",
    question:
      "Consider a carry lookahead adder for adding two n-bit integers, built using gates of fan-in at most two. The time to perform addition using this adder is",
    options: ["Θ(1)", "Θ(log n)", "Θ(√n)", "Θ(n)"],
    answers: [1],
    explanation:
      "A carry lookahead carry depends on all lower generate and propagate signals, an AND/OR over up to n terms. With unlimited fan-in that is constant depth, but with fan-in two a function of n inputs needs a tree of depth Θ(log n). So addition takes Θ(log n).",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2016-2-ripple-carry-latency",
    chapter: "digital-logic/combinational-circuits",
    type: "nat",
    question:
      "Consider an eight-bit ripple-carry adder for computing the sum of A and B, where A and B are integers represented in 2's complement form. If the decimal value of A is one, the decimal value of B that leads to the longest latency for the sum to stabilize is ______.",
    options: [],
    answers: [],
    range: [-1, -1],
    explanation:
      "The longest delay happens when a carry is generated in bit 0 and has to ripple through all eight bits. A = 0000 0001, so we need B to have 1 in every bit: B = 1111 1111, which is −1 in 2's complement. Adding 1 to it makes the carry travel from bit 0 to bit 7.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 2,
  },

  // ---- Digital Logic: sequential circuits and counters ----
  {
    id: "gate-2014-1-counter-decoder",
    chapter: "digital-logic/sequential-circuits",
    type: "mcq",
    question:
      "Let k = 2^n. A circuit is built by giving the output of an n-bit binary counter as input to an n-to-2^n bit decoder. This circuit is equivalent to a",
    options: ["k-bit binary up counter", "k-bit binary down counter", "k-bit ring counter", "k-bit Johnson counter"],
    answers: [2],
    explanation:
      "As the counter steps through 0, 1, …, k − 1, the decoder raises exactly one of its k outputs, and the raised output moves one position each clock, wrapping around. A single 1 circulating through k positions is a k-bit ring counter.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2015-1-jk-repeating-count",
    chapter: "digital-logic/sequential-circuits",
    type: "nat",
    question:
      "The minimum number of JK flip-flops required to construct a synchronous counter with the count sequence (0, 0, 1, 1, 2, 2, 3, 3, 0, 0, …) is ______.",
    options: [],
    answers: [],
    range: [3, 3],
    explanation:
      "The sequence has 8 distinct states before it repeats: each value appears twice, and the two copies must be different states so the counter knows whether to stay or move on. Eight states need log₂8 = 3 flip-flops.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 2,
  },
  {
    id: "gate-2016-1-jk-0102-sequence",
    chapter: "digital-logic/sequential-circuits",
    type: "nat",
    question:
      "We want to design a synchronous counter that counts the sequence 0-1-0-2-0-3 and then repeats. The minimum number of J-K flip-flops required to implement this counter is ______.",
    options: [],
    answers: [],
    range: [4, 4],
    explanation:
      "The output 0 appears three times, each followed by a different value, so the three 0s must be three different internal states. The cycle therefore has 6 states, which needs at least 3 flip-flops, but the outputs 0, 1, 2, 3 also have to be read directly from the flip-flops. With 2 bits for the value and 2 more bits to tell the three 0s apart, the minimum is 4.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 2,
  },

  // ---- Digital Logic: number systems and complements ----
  {
    id: "gate-2014-1-unknown-radix",
    chapter: "digital-logic/number-systems",
    type: "nat",
    question: "The base (or radix) of the number system such that the following equation holds is ______.\n312 / 20 = 13.1",
    options: [],
    answers: [],
    range: [5, 5],
    explanation:
      "In base b: 312 = 3b² + b + 2, 20 = 2b and 13.1 = b + 3 + 1/b. So 3b² + b + 2 = 2b(b + 3 + 1/b) = 2b² + 6b + 2, which gives b² = 5b, so b = 5. Check: 312 in base 5 is 82, 20 is 10, and 13.1 is 8.2.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2016-1-twos-complement-value",
    chapter: "digital-logic/number-systems",
    type: "nat",
    question: "The 16-bit 2's complement representation of an integer is 1111 1111 1111 0101; its decimal representation is ______.",
    options: [],
    answers: [],
    range: [-11, -11],
    explanation:
      "The sign bit is 1, so the number is negative. Its magnitude is the 2's complement: invert to 0000 0000 0000 1010 and add 1 to get 0000 0000 0000 1011 = 11. The value is −11.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2016-2-count-representations",
    chapter: "digital-logic/number-systems",
    type: "nat",
    question:
      "Let X be the number of distinct 16-bit integers in 2's complement representation. Let Y be the number of distinct 16-bit integers in sign magnitude representation. Then X − Y is ______.",
    options: [],
    answers: [],
    range: [1, 1],
    explanation:
      "2's complement gives 2^16 distinct values (−32768 to 32767). Sign magnitude has two bit patterns for zero (+0 and −0), so it represents only 2^16 − 1 distinct integers. X − Y = 1.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2019-minus-28",
    chapter: "digital-logic/number-systems",
    type: "mcq",
    question: "In 16-bit 2's complement representation, the decimal number −28 is:",
    options: ["1111 1111 0001 1100", "0000 0000 1110 0100", "1111 1111 1110 0100", "1000 0000 1110 0100"],
    answers: [2],
    explanation:
      "+28 is 0000 0000 0001 1100. Invert every bit (1111 1111 1110 0011) and add 1 to get 1111 1111 1110 0100.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 1,
  },
  {
    id: "gate-2021-1-base3-to-hex",
    chapter: "digital-logic/number-systems",
    type: "mcq",
    question: "Let the representation of a number in base 3 be 210. What is the hexadecimal representation of the number?",
    options: ["15", "21", "D2", "528"],
    answers: [0],
    explanation: "210 in base 3 is 2 × 9 + 1 × 3 + 0 = 21 in decimal, and 21 = 16 + 5 is 15 in hexadecimal.",
    paper: "GATE CSE 2021 Set 1",
    year: 2021,
    marks: 1,
  },
  {
    id: "gate-2021-2-binary-fraction",
    chapter: "digital-logic/number-systems",
    type: "nat",
    question: "If x and y are two decimal digits and (0.1101)₂ = (0.8xy5)₁₀, the decimal value of x + y is ______.",
    options: [],
    answers: [],
    range: [3, 3],
    explanation: "(0.1101)₂ = 1/2 + 1/4 + 1/16 = 0.5 + 0.25 + 0.0625 = 0.8125. So x = 1, y = 2 and x + y = 3.",
    paper: "GATE CSE 2021 Set 2",
    year: 2021,
    marks: 1,
  },
  {
    id: "gate-2017-2-hex-to-octal",
    chapter: "digital-logic/number-systems",
    type: "mcq",
    question:
      "The representation of the value of a 16-bit unsigned integer X in hexadecimal number system is BCA9. The representation of the value of X in octal number system is",
    options: ["571244", "736251", "571247", "136251"],
    answers: [3],
    explanation:
      "Write BCA9 in binary: 1011 1100 1010 1001. Regroup in threes from the right: 1 | 011 | 110 | 010 | 101 | 001, which reads 1 3 6 2 5 1 in octal.",
    paper: "GATE CSE 2017 Set 2",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2013-smallest-8-bit",
    chapter: "digital-logic/number-systems",
    type: "mcq",
    question: "The smallest integer that can be represented by an 8-bit number in 2's complement form is",
    options: ["−256", "−128", "−127", "0"],
    answers: [1],
    explanation: "An n-bit 2's complement number ranges from −2^(n−1) to 2^(n−1) − 1. For n = 8 that is −128 (1000 0000) to 127.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 1,
  },
  {
    id: "gate-2010-times-eight",
    chapter: "digital-logic/number-systems",
    type: "mcq",
    question: "P is a 16-bit signed integer. The 2's complement representation of P is (F87B)₁₆. The 2's complement representation of 8 × P is",
    options: ["(C3D8)₁₆", "(187B)₁₆", "(F878)₁₆", "(987B)₁₆"],
    answers: [0],
    explanation:
      "Multiplying by 8 is a left shift by 3 bits. F87B = 1111 1000 0111 1011; shifted left by 3 it is 1100 0011 1101 1000 = C3D8. The top bits shifted out are all 1s, the same as the new sign bit, so no overflow occurs (P = −1925 and 8P = −15400).",
    paper: "GATE CSE 2010",
    year: 2010,
    marks: 1,
  },

  // ---- Digital Logic: fixed and floating point arithmetic ----
  {
    id: "gate-2017-1-overflow-condition",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question:
      "When two 8-bit numbers A7…A0 and B7…B0 in 2's complement representation (with A0 and B0 as the least significant bits) are added using a ripple-carry adder, the sum bits obtained are S7…S0 and the carry bits are C7…C0. An overflow is said to have occurred if",
    options: [
      "the carry bit C7 is 1",
      "all the carry bits (C7, …, C0) are 1",
      "(A7 · B7 · S7′ + A7′ · B7′ · S7) is 1",
      "(A0 · B0 · S0′ + A0′ · B0′ · S0) is 1",
    ],
    answers: [2],
    explanation:
      "Overflow in 2's complement addition means two numbers of the same sign gave a result of the other sign. In terms of the sign bits: both negative but the sum positive (A7 B7 S7′), or both positive but the sum negative (A7′ B7′ S7). A carry out of bit 7 alone does not mean overflow.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2019-sign-magnitude-subtraction",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question:
      "Consider Z = X − Y, where X, Y and Z are all in sign-magnitude form. X and Y are each represented in n bits. To avoid overflow, the representation of Z would require a minimum of:",
    options: ["n bits", "n − 1 bits", "n + 1 bits", "n + 2 bits"],
    answers: [2],
    explanation:
      "With n bits in sign-magnitude, magnitudes go up to 2^(n−1) − 1. The worst case is X large positive and Y large negative, so |Z| can reach 2(2^(n−1) − 1) = 2^n − 2, which needs n magnitude bits plus a sign bit: n + 1 bits.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 1,
  },
  {
    id: "gate-2017-1-fixed-point-range",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question:
      "The n-bit fixed-point representation of an unsigned real number X uses f bits for the fraction part. Let i = n − f. The range of decimal values for X in this representation is",
    options: ["2^(−f) to 2^i", "2^(−f) to (2^i − 2^(−f))", "0 to 2^i", "0 to (2^i − 2^(−f))"],
    answers: [3],
    explanation:
      "All zeros gives 0. All ones gives an integer part of 2^i − 1 plus a fraction of 1 − 2^(−f), a total of 2^i − 2^(−f). The value 2^i itself would need one more integer bit.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2021-1-ieee-decode",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question:
      "Consider the following representation of a number in IEEE 754 single-precision floating point format with a bias of 127.\nS: 1   E: 10000001   F: 11110000000000000000000\nHere S, E and F denote the sign, exponent and fraction components of the floating point representation. The decimal value corresponding to the above representation (rounded to 2 decimal places) is",
    options: ["−7.75", "7.75", "−3.88", "3.88"],
    answers: [0],
    explanation:
      "S = 1, so the number is negative. E = 129, so the exponent is 129 − 127 = 2. The significand is 1.1111₂ = 1 + 0.5 + 0.25 + 0.125 + 0.0625 = 1.9375. Value = −1.9375 × 2² = −7.75.",
    paper: "GATE CSE 2021 Set 1",
    year: 2021,
    marks: 1,
  },
  {
    id: "gate-2020-ieee-division",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question:
      "Consider three registers R1, R2, and R3 that store numbers in IEEE-754 single precision floating point format. Assume that R1 and R2 contain the values (in hexadecimal notation) 0x42200000 and 0xC1200000, respectively. If R3 = R1 / R2, what is the value stored in R3?",
    options: ["0x40800000", "0xC0800000", "0x83400000", "0xC8500000"],
    answers: [1],
    explanation:
      "0x42200000 = 0 10000100 0100…: positive, exponent 132 − 127 = 5, significand 1.01₂ = 1.25, so R1 = 40. 0xC1200000 = 1 10000010 0100…: negative, exponent 3, significand 1.25, so R2 = −10. R3 = −4 = −1.0 × 2², stored as sign 1, exponent 129 = 10000001 and fraction 0: 1100 0000 1000 0…0 = 0xC0800000.",
    paper: "GATE CSE 2020",
    year: 2020,
    marks: 2,
  },

  // ---- Digital Logic: more questions ----
  {
    id: "gate-2007-boolean-function-count",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question: "What is the maximum number of different Boolean functions involving n Boolean variables?",
    options: ["n²", "2ⁿ", "2^(2ⁿ)", "2^(n²)"],
    answers: [2],
    explanation:
      "A truth table on n variables has 2ⁿ rows, and a function picks 0 or 1 for each row independently. That gives 2^(2ⁿ) different functions.",
    paper: "GATE CSE 2007",
    year: 2007,
    marks: 1,
  },
  {
    id: "gate-2010-minterm-expansion",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question: "The minterm expansion of f(P, Q, R) = PQ + QR′ + PR′ is",
    options: ["m2 + m4 + m6 + m7", "m0 + m1 + m3 + m5", "m0 + m1 + m6 + m7", "m2 + m3 + m4 + m5"],
    answers: [0],
    explanation:
      "List the rows each term covers (as PQR). PQ gives 110 and 111 (6, 7). QR′ gives 010 and 110 (2, 6). PR′ gives 100 and 110 (4, 6). Together: m2 + m4 + m6 + m7.",
    paper: "GATE CSE 2010",
    year: 2010,
    marks: 1,
  },
  {
    id: "gate-2016-2-xor-four-zero",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question:
      "Let x1 ⊕ x2 ⊕ x3 ⊕ x4 = 0 where x1, x2, x3, x4 are Boolean variables, and ⊕ is the XOR operator. Which one of the following must always be TRUE?",
    options: ["x1x2x3x4 = 0", "x1x3 + x2 = 0", "x1′ ⊕ x3′ = x2 ⊕ x4", "x1 + x2 + x3 + x4 = 0"],
    answers: [2],
    explanation:
      "XOR both sides with x2 ⊕ x4 to get x1 ⊕ x3 = x2 ⊕ x4. Complementing both inputs of an XOR does not change it, so x1′ ⊕ x3′ = x1 ⊕ x3 = x2 ⊕ x4. The others fail for x1 = x2 = x3 = x4 = 1, which satisfies the condition.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2014-xor-expression",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question:
      "Let ⊕ denote the Exclusive OR (XOR) operation. Let '1' and '0' denote the binary constants. Consider the following Boolean expression for F over two variables P and Q:\nF(P, Q) = ((1 ⊕ P) ⊕ (P ⊕ Q)) ⊕ ((P ⊕ Q) ⊕ (Q ⊕ 0))\nThe equivalent expression for F is",
    options: ["P + Q", "(P + Q)′", "P ⊕ Q", "(P ⊕ Q)′"],
    answers: [3],
    explanation:
      "XOR is associative and x ⊕ x = 0. The left part is 1 ⊕ P ⊕ P ⊕ Q = 1 ⊕ Q = Q′. The right part is P ⊕ Q ⊕ Q ⊕ 0 = P. So F = Q′ ⊕ P = (P ⊕ Q)′.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2009-nor-gate-count",
    chapter: "digital-logic/boolean-algebra",
    type: "mcq",
    question:
      "What is the minimum number of gates required to implement the Boolean function (AB + C) if we have to use only 2-input NOR gates?",
    options: ["2", "3", "4", "5"],
    answers: [1],
    explanation:
      "AB + C = (A + C)(B + C). NOR(A, C) = (A + C)′ and NOR(B, C) = (B + C)′, and a third NOR of those two gives ((A + C)′ + (B + C)′)′ = (A + C)(B + C). Three gates, and two cannot produce a function of all three inputs in this form.",
    paper: "GATE CSE 2009",
    year: 2009,
    marks: 1,
  },
  {
    id: "gate-2015-prime-implicant-count",
    chapter: "digital-logic/minimization",
    type: "nat",
    question: "The total number of prime implicants of the function f(w, x, y, z) = Σ(0, 2, 4, 5, 6, 10) is ______.",
    options: [],
    answers: [],
    range: [3, 3],
    explanation:
      "The largest groups are: w′z′ covering 0, 2, 4, 6; w′xy′ covering 4, 5 (5 cannot grow, since 1, 7 and 13 are 0); and x′yz′ covering 2, 10 (8 and 14 are 0). No other group is maximal, so there are 3 prime implicants.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-minimal-sop-dont-care",
    chapter: "digital-logic/minimization",
    type: "mcq",
    question:
      "Consider the following minterm expression for F:\nF(P, Q, R, S) = Σ 0, 2, 5, 7, 8, 10, 13, 15\nThe minterms 2, 7, 8 and 13 are 'do not care' terms. The minimal sum-of-products form for F is",
    options: ["QS′ + Q′S", "Q′S′ + QS", "Q′R′S′ + Q′RS′ + QR′S + QRS", "P′Q′S′ + P′QS + PQS + PQ′S′"],
    answers: [1],
    explanation:
      "Minterms 0, 2, 8, 10 are the four corners of the K-map: Q′S′. Minterms 5, 7, 13, 15 form the centre square: QS. Using the don't cares to complete both groups gives F = Q′S′ + QS.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2017-1-minimum-pos",
    chapter: "digital-logic/minimization",
    type: "mcq",
    question:
      "Given f(w, x, y, z) = Σm(0, 1, 2, 3, 7, 8, 10) + Σd(5, 6, 11, 15), where d represents the 'don't-care' condition in Karnaugh maps. Which of the following is a minimum product-of-sums (POS) form of f(w, x, y, z)?",
    options: [
      "f = (w′ + z′)(x′ + z)",
      "f = (w′ + z)(x + z)",
      "f = (w + z)(x′ + z)",
      "f = (w + z′)(x′ + z)",
    ],
    answers: [0],
    explanation:
      "The zeros of f are 4, 9, 12, 13 and 14. Group them with don't cares: 4, 6, 12, 14 (x = 1, z = 0) gives the sum term (x′ + z), and 9, 11, 13, 15 (w = 1, z = 1) gives (w′ + z′). So f = (w′ + z′)(x′ + z).",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 2,
  },
  {
    id: "gate-2019-nor-xnor-count",
    chapter: "digital-logic/minimization",
    type: "nat",
    question:
      "What is the minimum number of 2-input NOR gates required to implement a 4-variable function expressed in sum-of-minterms form as f = Σ(0, 2, 5, 7, 8, 10, 13, 15)? Assume that all the inputs and their complements are available.",
    options: [],
    answers: [],
    range: [3, 3],
    explanation:
      "With variables A, B, C, D, minterms 0, 2, 8, 10 give B′D′ and 5, 7, 13, 15 give BD, so f = B′D′ + BD = (B ⊕ D)′. With complements available: NOR(B, D′) = B′D and NOR(B′, D) = BD′, and a NOR of those two is (B′D + BD′)′ = f. That is 3 gates.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 2,
  },
  {
    id: "gate-2007-decoder-6-to-64",
    chapter: "digital-logic/combinational-circuits",
    type: "mcq",
    question:
      "How many 3-to-8 line decoders with an enable input are needed to construct a 6-to-64 line decoder without using any other logic gates?",
    options: ["7", "8", "9", "10"],
    answers: [2],
    explanation:
      "Eight decoders give the 64 outputs, each fed the low 3 address bits. A ninth decoder takes the high 3 bits and drives the enable inputs of those eight, so exactly one of them is active. 8 + 1 = 9.",
    paper: "GATE CSE 2007",
    year: 2007,
    marks: 2,
  },
  {
    id: "gate-2015-johnson-counter",
    chapter: "digital-logic/sequential-circuits",
    type: "mcq",
    question: "Consider a 4-bit Johnson counter with an initial value of 0000. The counting sequence of this counter is",
    options: [
      "0, 1, 3, 7, 15, 14, 12, 8, 0",
      "0, 1, 3, 5, 7, 9, 11, 13, 15, 0",
      "0, 2, 4, 6, 8, 10, 12, 14, 0",
      "0, 8, 12, 14, 15, 7, 3, 1, 0",
    ],
    answers: [3],
    explanation:
      "A Johnson counter shifts right and feeds the complement of the last bit into the first. From 0000: 1000 (8), 1100 (12), 1110 (14), 1111 (15), 0111 (7), 0011 (3), 0001 (1), then back to 0000. A 4-bit Johnson counter has 2 × 4 = 8 states.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-2-unknown-base-pairs",
    chapter: "digital-logic/number-systems",
    type: "nat",
    question: "Consider the equation (123)₅ = (x8)ᵧ with x and y as unknown. The number of possible solutions is ______.",
    options: [],
    answers: [],
    range: [3, 3],
    explanation:
      "(123)₅ = 25 + 10 + 3 = 38, and (x8)ᵧ = xy + 8, so xy = 30. The digit 8 needs y ≥ 9, and the digit x needs 1 ≤ x < y. The pairs are (1, 30), (2, 15) and (3, 10): 3 solutions.",
    paper: "GATE CSE 2014 Set 2",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2009-octal-to-hex",
    chapter: "digital-logic/number-systems",
    type: "mcq",
    question: "(1217)₈ is equivalent to",
    options: ["(1217)₁₆", "(028F)₁₆", "(2297)₁₀", "(0B17)₁₆"],
    answers: [1],
    explanation:
      "Write each octal digit in 3 bits: 001 010 001 111. Regroup in fours from the right: 0010 1000 1111 = 28F in hexadecimal (655 in decimal).",
    paper: "GATE CSE 2009",
    year: 2009,
    marks: 1,
  },
  {
    id: "gate-2018-fixed-point-exact",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question:
      "Consider the unsigned 8-bit fixed point binary number representation below,\nb7 b6 b5 b4 b3 ⋅ b2 b1 b0\nwhere the position of the binary point is between b3 and b2. Assume b7 is the most significant bit. Some of the decimal numbers listed below cannot be represented exactly in the above representation:\n(i) 31.500\n(ii) 0.875\n(iii) 12.100\n(iv) 3.001\nWhich one of the following statements is true?",
    options: [
      "None of (i), (ii), (iii), (iv) can be exactly represented",
      "Only (ii) cannot be exactly represented",
      "Only (iii) and (iv) cannot be exactly represented",
      "Only (i) and (ii) cannot be exactly represented",
    ],
    answers: [2],
    explanation:
      "With 3 fraction bits every value is a multiple of 1/8. 31.5 = 11111.100 and 0.875 = 00000.111 fit exactly. 0.1 and 0.001 are not multiples of 1/8, so 12.100 and 3.001 cannot be represented exactly.",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 1,
  },
  {
    id: "gate-2014-2-ieee-minus-14-25",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question:
      "The value of a float type variable is represented using the single-precision 32-bit floating point format of IEEE-754 standard that uses 1 bit for sign, 8 bits for biased exponent and 23 bits for mantissa. A float type variable X is assigned the decimal value of −14.25. The representation of X in hexadecimal notation is",
    options: ["C1640000H", "416C0000H", "41640000H", "C16C0000H"],
    answers: [0],
    explanation:
      "14.25 = 1110.01₂ = 1.11001 × 2³. Sign 1, exponent 3 + 127 = 130 = 10000010, fraction 11001 followed by zeros. The bits 1 10000010 1100100… regroup as 1100 0001 0110 0100 0000 … = C1640000.",
    paper: "GATE CSE 2014 Set 2",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2008-ieee-zero",
    chapter: "digital-logic/computer-arithmetic",
    type: "mcq",
    question: "In the IEEE floating point representation the hexadecimal value 0x00000000 corresponds to",
    options: [
      "The normalized value 2^(−127)",
      "The normalized value 2^(−126)",
      "The normalized value +0",
      "The special value +0",
    ],
    answers: [3],
    explanation:
      "An all-zero exponent field is reserved: it does not mean a normalized number with exponent −127. With the fraction also zero and the sign bit 0, the pattern is the special value +0.",
    paper: "GATE CSE 2008",
    year: 2008,
    marks: 1,
  },

  // ---- Operating Systems: processes and threads ----
  {
    id: "gate-2008-three-forks",
    chapter: "operating-systems/processes-and-threads",
    type: "mcq",
    question: "A process executes the code\nfork();\nfork();\nfork();\nThe total number of child processes created is",
    options: ["3", "4", "7", "8"],
    answers: [2],
    explanation:
      "Every fork doubles the number of processes: 1 → 2 → 4 → 8. One of the eight is the original process, so 8 − 1 = 7 child processes are created.",
    paper: "GATE CSE 2008",
    year: 2008,
    marks: 1,
  },
  {
    id: "gate-2017-1-thread-shared",
    chapter: "operating-systems/processes-and-threads",
    type: "mcq",
    question:
      "Which of the following is/are shared by all the threads in a process?\nI. Program counter\nII. Stack\nIII. Address space\nIV. Registers",
    options: ["I and II only", "III only", "IV only", "III and IV only"],
    answers: [1],
    explanation:
      "Each thread runs its own sequence of instructions, so it needs its own program counter, registers and stack. What the threads of a process share is the address space: code, global data, heap and open files.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },

  // ---- Operating Systems: CPU scheduling ----
  {
    id: "gate-2014-1-srtf-turnaround",
    chapter: "operating-systems/cpu-scheduling",
    type: "nat",
    question:
      "Consider the following set of processes that need to be scheduled on a single CPU. All the times are given in milliseconds.\nProcess  Arrival time  Execution time\nA        0             6\nB        3             2\nC        5             4\nD        7             6\nE        10            3\nUsing the shortest remaining time first scheduling algorithm, the average process turnaround time (in msec) is ______.",
    options: [],
    answers: [],
    range: [7.2, 7.2],
    explanation:
      "Timeline: A 0–3, B arrives with 2 < 3 remaining, so B 3–5. A 5–8 (C arrived with 4 > 1, D at 7 with 6). C 8–12 (E arrives at 10 with 3, C has 2 left). E 12–15, D 15–21. Turnaround = completion − arrival: A 8, B 2, C 7, D 14, E 5. Average = 36 / 5 = 7.2.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2015-3-lowest-turnaround",
    chapter: "operating-systems/cpu-scheduling",
    type: "mcq",
    question:
      "For the processes listed in the following table, which of the following scheduling schemes will give the lowest average turnaround time?\nProcess  Arrival time  Processing time\nA        0             3\nB        1             6\nC        4             4\nD        6             2",
    options: [
      "First Come First Serve",
      "Non-preemptive Shortest Job First",
      "Shortest Remaining Time",
      "Round Robin with Quantum value two",
    ],
    answers: [2],
    explanation:
      "Total turnaround times: FCFS (A 0–3, B 3–9, C 9–13, D 13–15) gives 3 + 8 + 9 + 9 = 29. Non-preemptive SJF (A, B, D, C) gives 3 + 8 + 5 + 11 = 27. SRT runs A 0–3, B 3–4, C 4–8, D 8–10, B 10–15, giving 3 + 14 + 4 + 4 = 25. Round robin with quantum 2 gives 33. SRT is lowest.",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 1,
  },

  // ---- Operating Systems: process synchronization ----
  {
    id: "gate-2016-2-semaphore-blocked",
    chapter: "operating-systems/synchronization",
    type: "nat",
    question:
      "Consider a non-negative counting semaphore S. The operation P(S) decrements S, and V(S) increments S. During an execution, 20 P(S) operations and 12 V(S) operations are issued in some order. The largest initial value of S for which at least one P(S) operation will remain blocked is ______.",
    options: [],
    answers: [],
    range: [7, 7],
    explanation:
      "Starting from x, the operations can satisfy at most x + 12 P operations in total. At least one of the 20 stays blocked when x + 12 < 20, that is x ≤ 7. With x = 8 every P can eventually succeed, so the largest value is 7.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2013-semaphore-max-x",
    chapter: "operating-systems/synchronization",
    type: "mcq",
    question:
      "A shared variable x, initialized to zero, is operated on by four concurrent processes W, X, Y, Z as follows. Each of the processes W and X reads x from memory, increments by one, stores it to memory, and then terminates. Each of the processes Y and Z reads x from memory, decrements by two, stores it to memory, and then terminates. Each process before reading x invokes the P operation (i.e., wait) on a counting semaphore S and invokes the V operation (i.e., signal) on the semaphore S after storing x to memory. Semaphore S is initialized to two. What is the maximum possible value of x after all processes complete execution?",
    options: ["−2", "−1", "1", "2"],
    answers: [3],
    explanation:
      "S = 2 lets two processes be inside at once, so updates can be lost. Let W read x = 0 and Y read x = 0 together. Y writes −2, then W writes 1, wiping out Y's update. Z now reads 1 while X also reads 1; Z writes −1, then X writes 2. Both decrements were lost, so x can end at 2.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 2,
  },
  {
    id: "gate-2010-print-zero",
    chapter: "operating-systems/synchronization",
    type: "mcq",
    question:
      "The following program consists of 3 concurrent processes and 3 binary semaphores. The semaphores are initialized as S0 = 1, S1 = 0, S2 = 0.\nProcess P0:\nwhile (true) {\n    wait(S0);\n    print '0';\n    release(S1);\n    release(S2);\n}\nProcess P1:\nwait(S1);\nrelease(S0);\nProcess P2:\nwait(S2);\nrelease(S0);\nHow many times will process P0 print '0'?",
    options: ["At least twice", "Exactly twice", "Exactly thrice", "Exactly once"],
    answers: [0],
    explanation:
      "P0 prints once and releases S1 and S2. P1 and P2 each release S0 once. If P0 waits on S0 between the two releases, it prints after each one: three times in all. If both releases happen first, the binary semaphore just stays at 1 and P0 prints only once more: twice in all. So the count is at least two.",
    paper: "GATE CSE 2010",
    year: 2010,
    marks: 2,
  },

  // ---- Operating Systems: memory management and paging ----
  {
    id: "gate-2015-2-tlb-tag",
    chapter: "operating-systems/memory-management",
    type: "nat",
    question:
      "A computer system implements a 40-bit virtual address, page size of 8 kilobytes, and a 128-entry translation look-aside buffer (TLB) organized into 32 sets each having four ways. Assume that the TLB tag does not store any process id. The minimum length of the TLB tag in bits is ______.",
    options: [],
    answers: [],
    range: [22, 22],
    explanation:
      "8 KB pages use 13 offset bits, so the virtual page number is 40 − 13 = 27 bits. 32 sets need 5 bits of the page number as the set index, and the rest is the tag: 27 − 5 = 22 bits.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 2,
  },
  {
    id: "gate-2016-1-page-table-size",
    chapter: "operating-systems/memory-management",
    type: "nat",
    question:
      "Consider a computer system with 40-bit virtual addressing and page size of sixteen kilobytes. If the computer system has a one-level page table per process and each page table entry requires 48 bits, then the size of the per-process page table is ______ megabytes.",
    options: [],
    answers: [],
    range: [384, 384],
    explanation:
      "16 KB pages use 14 offset bits, leaving 26 bits of page number, so the table has 2^26 entries. Each entry is 48 bits = 6 bytes. Size = 2^26 × 6 bytes = 6 × 64 MB = 384 MB.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2014-3-tlb-access-time",
    chapter: "operating-systems/memory-management",
    type: "nat",
    question:
      "Consider a paging hardware with a TLB. Assume that the entire page table and all the pages are in the physical memory. It takes 10 milliseconds to search the TLB and 80 milliseconds to access the physical memory. If the TLB hit ratio is 0.6, the effective memory access time (in milliseconds) is ______.",
    options: [],
    answers: [],
    range: [122, 122],
    explanation:
      "On a hit: TLB search + one memory access = 10 + 80 = 90. On a miss: TLB search + page table access + memory access = 10 + 80 + 80 = 170. EMAT = 0.6 × 90 + 0.4 × 170 = 54 + 68 = 122.",
    paper: "GATE CSE 2014 Set 3",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2014-1-optimal-faults",
    chapter: "operating-systems/memory-management",
    type: "nat",
    question:
      "Assume that there are 3 page frames which are initially empty. If the page reference string is 1, 2, 3, 4, 2, 1, 5, 3, 2, 4, 6, the number of page faults using the optimal replacement policy is ______.",
    options: [],
    answers: [],
    range: [7, 7],
    explanation:
      "1, 2, 3: three faults. 4: evict 3 (used furthest away), fault 4. 2 and 1 hit. 5: evict 1 (never used again), fault 5. 3: evict 5, fault 6. 2 and 4 hit. 6: fault 7. Total 7.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2014-2-mru-optimal",
    chapter: "operating-systems/memory-management",
    type: "mcq",
    question:
      "A computer has twenty physical page frames which contain pages numbered 101 through 120. Now a program accesses the pages numbered 1, 2, …, 100 in that order, and repeats the access sequence THRICE. Which one of the following page replacement policies experiences the same number of page faults as the optimal page replacement policy for this program?",
    options: ["Least-recently-used", "First-in-first-out", "Last-in-first-out", "Most-recently-used"],
    answers: [3],
    explanation:
      "In a cyclic scan larger than memory, the page just used is the one needed furthest in the future, so the optimal policy evicts the most recently used page. MRU makes exactly those choices. LRU and FIFO instead evict the page needed soonest and fault on every access.",
    paper: "GATE CSE 2014 Set 2",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2010-fifo-reverse",
    chapter: "operating-systems/memory-management",
    type: "mcq",
    question:
      "A system uses FIFO policy for page replacement. It has 4 page frames with no pages loaded to begin with. The system first accesses 100 distinct pages in some order and then accesses the same 100 pages but now in the reverse order. How many page faults will occur?",
    options: ["196", "192", "197", "195"],
    answers: [0],
    explanation:
      "The first pass faults on all 100 pages and leaves the last four pages in memory. The reverse pass starts with exactly those four, so they hit, and the remaining 96 pages fault. Total 100 + 96 = 196.",
    paper: "GATE CSE 2010",
    year: 2010,
    marks: 1,
  },
  {
    id: "gate-2013-three-level-page-size",
    chapter: "operating-systems/memory-management",
    type: "mcq",
    question:
      "A computer uses 46-bit virtual address, 32-bit physical address, and a three-level paged page table organization. The page table base register stores the base address of the first-level table (T1), which occupies exactly one page. Each entry of T1 stores the base address of a page of the second-level table (T2). Each entry of T2 stores the base address of a page of the third-level table (T3). Each entry of T3 stores a page table entry (PTE). The PTE is 32 bits in size. What is the size of a page in KB in this computer?",
    options: ["2", "4", "8", "16"],
    answers: [2],
    explanation:
      "Let the page size be 2^p bytes. Each table fills one page with 4-byte entries, so each level indexes p − 2 bits. Three levels plus the offset cover the address: 3(p − 2) + p = 46, so 4p = 52 and p = 13. The page size is 2^13 bytes = 8 KB.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 2,
  },

  // ---- Operating Systems: file systems and disks ----
  {
    id: "gate-2012-max-file-size",
    chapter: "operating-systems/file-systems-and-disks",
    type: "mcq",
    question:
      "A file system with 300 GByte disk uses a file descriptor with 8 direct block addresses, 1 indirect block address and 1 doubly indirect block address. The size of each disk block is 128 Bytes and the size of each disk block address is 8 Bytes. The maximum possible file size in this file system is",
    options: ["3 KBytes", "35 KBytes", "280 KBytes", "dependent on the size of the disk"],
    answers: [1],
    explanation:
      "A block holds 128 / 8 = 16 addresses. The file can reach 8 direct blocks + 16 through the indirect block + 16 × 16 = 256 through the doubly indirect block = 280 blocks. 280 × 128 bytes = 35,840 bytes = 35 KB.",
    paper: "GATE CSE 2012",
    year: 2012,
    marks: 2,
  },

  // ---- Computer Networks: data link layer and MAC ----
  {
    id: "gate-2016-2-csma-cd-min-frame",
    chapter: "computer-networks/data-link-layer",
    type: "nat",
    question:
      "A network has a data transmission bandwidth of 20 × 10^6 bits per second. It uses CSMA/CD in the MAC layer. The maximum signal propagation time from one node to another node is 40 microseconds. The minimum size of a frame in the network is ______ bytes.",
    options: [],
    answers: [],
    range: [200, 200],
    explanation:
      "A sender must still be transmitting when a collision from the far end gets back to it, so the transmission time must be at least 2 × propagation time = 80 µs. In 80 µs at 20 Mbps it sends 80 × 10^−6 × 20 × 10^6 = 1600 bits = 200 bytes.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2016-1-stop-and-wait-throughput",
    chapter: "computer-networks/data-link-layer",
    type: "nat",
    question:
      "A sender uses the Stop-and-Wait ARQ protocol for reliable transmission of frames. Frames are of size 1000 bytes and the transmission rate at the sender is 80 Kbps (1 Kbps = 1000 bits/second). Size of an acknowledgement is 100 bytes and the transmission rate at the receiver is 8 Kbps. The one-way propagation delay is 100 milliseconds. Assuming no frame is lost, the sender throughput is ______ bytes/second.",
    options: [],
    answers: [],
    range: [2500, 2500],
    explanation:
      "One cycle: frame transmission 8000 / 80,000 = 0.1 s, propagation 0.1 s, acknowledgement transmission 800 / 8000 = 0.1 s, propagation back 0.1 s. That is 0.4 s per 1000 bytes, so throughput = 1000 / 0.4 = 2500 bytes per second.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 2,
  },
  {
    id: "gate-2014-1-selective-repeat-bits",
    chapter: "computer-networks/data-link-layer",
    type: "nat",
    question:
      "Consider a selective repeat sliding window protocol that uses a frame size of 1 KB to send data on a 1.5 Mbps link with a one-way latency of 50 msec. To achieve a link utilization of 60%, the minimum number of bits required to represent the sequence number field is ______.",
    options: [],
    answers: [],
    range: [5, 5],
    explanation:
      "Transmitting one frame takes about 8000 / (1.5 × 10^6) ≈ 5.3 ms. Utilization with window N is N × 5.3 / (5.3 + 100) = 0.6, so N ≈ 11.9, that is 12 frames. Selective repeat needs a sequence space of at least 2N = 24 numbers, which needs 5 bits.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2014-bit-stuffing",
    chapter: "computer-networks/data-link-layer",
    type: "mcq",
    question:
      "A bit-stuffing based framing protocol uses an 8-bit delimiter pattern of 01111110. If the output bit-string after stuffing is 01111100101, then the input bit-string is",
    options: ["0111110100", "0111110101", "0111111101", "0111111111"],
    answers: [1],
    explanation:
      "The sender inserts a 0 after every five consecutive 1s so the data can never look like the delimiter. In 01111100101 the 0 right after the run 11111 is the stuffed bit. Removing it gives 0111110101.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },

  // ---- Computer Networks: IP addressing and subnetting ----
  {
    id: "gate-2015-3-last-host-27",
    chapter: "computer-networks/ip-addressing",
    type: "nat",
    question:
      "In the network 200.10.11.144/27, the fourth octet (in decimal) of the last IP address of the network which can be assigned to a host is ______.",
    options: [],
    answers: [],
    range: [158, 158],
    explanation:
      "A /27 leaves 5 host bits, so blocks are 32 addresses: …128 to …159 contains 144. The last address, 159, is the broadcast address, so the last host address ends in 158.",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2012-cidr-allocation",
    chapter: "computer-networks/ip-addressing",
    type: "mcq",
    question:
      "An Internet Service Provider (ISP) has the following chunk of CIDR-based IP addresses available with it: 245.248.128.0/20. The ISP wants to give half of this chunk of addresses to Organization A, and a quarter to Organization B, while retaining the remaining with itself. Which of the following is a valid allocation of addresses to A and B?",
    options: [
      "245.248.136.0/21 and 245.248.128.0/22",
      "245.248.128.0/21 and 245.248.128.0/22",
      "245.248.132.0/22 and 245.248.132.0/21",
      "245.248.136.0/24 and 245.248.132.0/21",
    ],
    answers: [0],
    explanation:
      "The /20 covers 245.248.128.0 to 245.248.143.255. Half is a /21 (128.0 or 136.0), a quarter is a /22. A = 136.0/21 (136–143) and B = 128.0/22 (128–131) do not overlap, which works. Option B overlaps A and B; options C and D have the sizes swapped or wrong, and 132.0 is not a valid /21 start.",
    paper: "GATE CSE 2012",
    year: 2012,
    marks: 2,
  },
  {
    id: "gate-2014-3-third-fragment",
    chapter: "computer-networks/ip-addressing",
    type: "mcq",
    question:
      "An IP router with a Maximum Transmission Unit (MTU) of 1500 bytes has received an IP packet of size 4404 bytes with an IP header of length 20 bytes. The values of the relevant fields in the header of the third IP fragment generated by the router for this packet are",
    options: [
      "MF bit: 0, Datagram Length: 1444; Offset: 370",
      "MF bit: 1, Datagram Length: 1424; Offset: 185",
      "MF bit: 1, Datagram Length: 1500; Offset: 370",
      "MF bit: 0, Datagram Length: 1424; Offset: 2960",
    ],
    answers: [0],
    explanation:
      "The packet carries 4404 − 20 = 4384 data bytes. Each fragment can carry 1480 (a multiple of 8). Fragments carry 1480, 1480 and 1424 bytes. The third has length 1424 + 20 = 1444, offset 2960 / 8 = 370, and MF = 0 because it is the last.",
    paper: "GATE CSE 2014 Set 3",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2017-2-record-route",
    chapter: "computer-networks/ip-addressing",
    type: "nat",
    question:
      "The maximum number of IPv4 router addresses that can be listed in the record route (RR) option field of an IPv4 header is ______.",
    options: [],
    answers: [],
    range: [9, 9],
    explanation:
      "IPv4 options can use at most 40 bytes (a 60-byte maximum header minus 20 fixed bytes). The record route option spends 3 bytes on type, length and pointer, leaving 37 bytes: room for 9 four-byte addresses.",
    paper: "GATE CSE 2017 Set 2",
    year: 2017,
    marks: 1,
  },

  // ---- Computer Networks: routing ----
  {
    id: "gate-2014-rip-ospf",
    chapter: "computer-networks/routing",
    type: "mcq",
    question:
      "Which one of the following is TRUE about the interior gateway routing protocols – Routing Information Protocol (RIP) and Open Shortest Path First (OSPF)?",
    options: [
      "RIP uses distance vector routing and OSPF uses link state routing",
      "OSPF uses distance vector routing and RIP uses link state routing",
      "Both RIP and OSPF use link state routing",
      "Both RIP and OSPF use distance vector routing",
    ],
    answers: [0],
    explanation:
      "RIP routers exchange their distance tables with neighbours (Bellman-Ford, hop count). OSPF routers flood link state advertisements and each computes shortest paths with Dijkstra's algorithm.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },

  // ---- Computer Networks: TCP, UDP and congestion control ----
  {
    id: "gate-2015-3-tcp-false",
    chapter: "computer-networks/transport-layer",
    type: "mcq",
    question:
      "Suppose two hosts use a TCP connection to transfer a large file. Which of the following statements is/are FALSE with respect to the TCP connection?\nI. If the sequence number of a segment is m, then the sequence number of the subsequent segment is always m + 1.\nII. If the estimated round trip time at any given point of time is t sec, the value of the retransmission timeout is always set to greater than or equal to t sec.\nIII. The size of the advertised window never changes during the course of the TCP connection.\nIV. The number of unacknowledged bytes at the sender is always less than or equal to the advertised window.",
    options: ["III only", "I and III only", "I and IV only", "II and IV only"],
    answers: [1],
    explanation:
      "I is false: TCP numbers bytes, so the next segment's number is m plus the bytes in this segment. III is false: the receiver advertises a window that changes as its buffer fills and empties. II is true (timeout = estimated RTT + a margin) and IV is true (the sender never has more than the window outstanding).",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 2,
  },
  {
    id: "gate-2018-sequence-wraparound",
    chapter: "computer-networks/transport-layer",
    type: "nat",
    question:
      "Consider a long-lived TCP session with an end-to-end bandwidth of 1 Gbps (= 10^9 bits-per-second). The session starts with a sequence number of 1234. The minimum time (in seconds, rounded to the closest integer) before this sequence number can be used again is ______.",
    options: [],
    answers: [],
    range: [34, 34],
    explanation:
      "TCP sequence numbers count bytes in a 32-bit space, so the number 1234 comes round again after 2^32 bytes. Sending 2^32 × 8 bits at 10^9 bits per second takes about 34.36 s, which rounds to 34.",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 1,
  },
  {
    id: "gate-2014-1-congestion-window",
    chapter: "computer-networks/transport-layer",
    type: "nat",
    question:
      "Let the size of congestion window of a TCP connection be 32 KB when a timeout occurs. The round trip time of the connection is 100 msec and the maximum segment size used is 2 KB. The time taken (in msec) by the TCP connection to get back to 32 KB congestion window is ______.",
    options: [],
    answers: [],
    range: [1100, 1300],
    explanation:
      "After the timeout the threshold becomes 16 KB and the window restarts at 1 MSS = 2 KB. Slow start doubles it each RTT: 2 → 4 → 8 → 16 KB (3 RTTs). Congestion avoidance then adds 2 KB per RTT: 18, 20, …, 32 KB (8 RTTs). 11 RTTs = 1100 ms. The official key accepted 1100 to 1300 to allow other counting conventions.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 2,
  },

  // ---- Computer Networks: application layer ----
  {
    id: "gate-2015-2-socket-order",
    chapter: "computer-networks/application-layer",
    type: "mcq",
    question:
      "Identify the correct order in which a server process must invoke the function calls accept, bind, listen, and recv according to UNIX socket API.",
    options: [
      "listen, accept, bind, recv",
      "bind, listen, accept, recv",
      "bind, accept, listen, recv",
      "accept, listen, bind, recv",
    ],
    answers: [1],
    explanation:
      "The server first binds its socket to an address and port, then listens to mark it as accepting connections, then accepts a client connection, and only then receives data on it.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2016-1-address-resolution",
    chapter: "computer-networks/application-layer",
    type: "mcq",
    question: "Which one of the following protocols is NOT used to resolve one form of address to another one?",
    options: ["DNS", "ARP", "DHCP", "RARP"],
    answers: [2],
    explanation:
      "DNS maps names to IP addresses, ARP maps IP to MAC addresses and RARP maps MAC to IP addresses. DHCP assigns addresses and other settings to hosts; it does not translate one kind of address into another.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2012-application-pdu",
    chapter: "computer-networks/application-layer",
    type: "mcq",
    question: "The protocol data unit (PDU) for the application layer in the Internet stack is",
    options: ["Segment", "Datagram", "Message", "Frame"],
    answers: [2],
    explanation:
      "Application layer data is a message. The transport layer wraps it in segments, the network layer in datagrams and the link layer in frames.",
    paper: "GATE CSE 2012",
    year: 2012,
    marks: 1,
  },
  {
    id: "gate-2012-email-transport",
    chapter: "computer-networks/application-layer",
    type: "mcq",
    question: "Which of the following transport layer protocols is used to support electronic mail?",
    options: ["SMTP", "IP", "TCP", "UDP"],
    answers: [2],
    explanation:
      "Mail is carried by SMTP, but SMTP is an application layer protocol and IP is a network layer protocol. SMTP runs over TCP, which is the transport layer protocol that supports e-mail.",
    paper: "GATE CSE 2012",
    year: 2012,
    marks: 1,
  },

  // ---- DBMS: ER model ----
  {
    id: "gate-2015-1-er-min-relations",
    chapter: "dbms/er-model",
    type: "nat",
    question:
      "Consider an Entity-Relationship (ER) model in which entity sets E1 and E2 are connected by an m:n relationship R12. E1 and E3 are connected by a 1:n (1 on the side of E1 and n on the side of E3) relationship R13. E1 has two single-valued attributes a11 and a12 of which a11 is the key attribute. E2 has two single-valued attributes a21 and a22 of which a21 is the key attribute. E3 has two single-valued attributes a31 and a32 of which a31 is the key attribute. The relationships do not have any attributes. If a relational model is derived from the above ER model, then the minimum number of relations that would be generated if all the relations are in 3NF is ______.",
    options: [],
    answers: [],
    range: [4, 4],
    explanation:
      "Each entity set needs its own relation: E1(a11, a12), E2(a21, a22), E3(a31, a32). The 1:n relationship R13 folds into the n side, so E3 gets a foreign key a11. The m:n relationship R12 needs its own relation (a11, a21). That is 4 relations, all in 3NF.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 2,
  },

  // ---- DBMS: relational algebra and SQL ----
  {
    id: "gate-2012-foreign-key-algebra",
    chapter: "dbms/relational-algebra-and-sql",
    type: "mcq",
    question:
      "Suppose R1(A, B) and R2(C, D) are two relation schemas. Let r1 and r2 be the corresponding relation instances. B is a foreign key that refers to C in R2. If data in r1 and r2 satisfy referential integrity constraints, which of the following is ALWAYS TRUE?",
    options: ["Π_B(r1) − Π_C(r2) = ∅", "Π_C(r2) − Π_B(r1) = ∅", "Π_B(r1) = Π_C(r2)", "Π_B(r1) − Π_C(r2) ≠ ∅"],
    answers: [0],
    explanation:
      "Referential integrity says every B value in r1 appears as a C value in r2, so the set of B values is a subset of the C values and B minus C is empty. The reverse need not hold: r2 can have C values no row of r1 refers to.",
    paper: "GATE CSE 2012",
    year: 2012,
    marks: 1,
  },
  {
    id: "gate-2015-1-sql-select",
    chapter: "dbms/relational-algebra-and-sql",
    type: "mcq",
    question: "SELECT operation in SQL is equivalent to",
    options: [
      "the selection operation in relational algebra",
      "the selection operation in relational algebra, except that SELECT in SQL retains duplicates",
      "the projection operation in relational algebra",
      "the projection operation in relational algebra, except that SELECT in SQL retains duplicates",
    ],
    answers: [3],
    explanation:
      "The SELECT list chooses columns, which is projection (π); the WHERE clause is what corresponds to selection (σ). Relational algebra works on sets, but SQL keeps duplicate rows unless DISTINCT is used.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-2-nested-in-query",
    chapter: "dbms/relational-algebra-and-sql",
    type: "mcq",
    question:
      "SQL allows duplicate tuples in relations, and correspondingly defines the multiplicity of tuples in the result of joins. Which one of the following queries always gives the same answer as the nested query shown below:\nselect * from R where a in (select S.a from S)",
    options: [
      "select R.* from R, S where R.a = S.a",
      "select distinct R.* from R, S where R.a = S.a",
      "select R.* from R, (select distinct a from S) as S1 where R.a = S1.a",
      "select R.* from R, S where R.a = S.a and is unique R",
    ],
    answers: [2],
    explanation:
      "The IN query returns each row of R once per copy in R, however many matching rows S has. A plain join repeats an R row once per matching S row, and DISTINCT would also merge duplicates that R itself has. Joining with the distinct values of S.a gives each R row exactly one match, so the multiplicities agree.",
    paper: "GATE CSE 2014 Set 2",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2014-1-foreign-key-check",
    chapter: "dbms/relational-algebra-and-sql",
    type: "mcq",
    question:
      "Given the following statements:\nS1: A foreign key declaration can always be replaced by an equivalent check assertion in SQL.\nS2: Given the table R(a, b, c) where a and b together form the primary key, the following is a valid table definition.\nCREATE TABLE S (\n    a INTEGER,\n    d INTEGER,\n    e INTEGER,\n    PRIMARY KEY (d),\n    FOREIGN KEY (a) references R)\nWhich one of the following statements is CORRECT?",
    options: [
      "S1 is TRUE and S2 is FALSE.",
      "Both S1 and S2 are TRUE.",
      "S1 is FALSE and S2 is TRUE.",
      "Both S1 and S2 are FALSE.",
    ],
    answers: [3],
    explanation:
      "S2 is false: a foreign key must refer to a key of R, and a alone is not a key (the key is (a, b)). S1 is false too: a check assertion can test that values exist, but it cannot express referential actions such as ON DELETE CASCADE, so it is not always equivalent.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2015-3-full-outer-join",
    chapter: "dbms/relational-algebra-and-sql",
    type: "mcq",
    question:
      "Consider two relations R1(A, B) with the tuples (1, 5), (3, 7) and R2(A, C) = (1, 7), (4, 9). Assume that R(A, B, C) is the full natural outer join of R1 and R2. Consider the following tuples of the form (A, B, C): a = (1, 5, null), b = (1, null, 7), c = (3, null, 9), d = (4, 7, null), e = (1, 5, 7), f = (3, 7, null), g = (4, null, 9). Which one of the following statements is correct?",
    options: [
      "R contains a, b, e, f, g but not c, d.",
      "R contains all of a, b, c, d, e, f, g.",
      "R contains e, f, g but not a, b.",
      "R contains e but not f, g.",
    ],
    answers: [2],
    explanation:
      "A = 1 appears in both relations, so they join to (1, 5, 7) = e. A = 3 is only in R1, giving (3, 7, null) = f, and A = 4 is only in R2, giving (4, null, 9) = g. Nothing else is produced, so a and b are not in R.",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-3-nested-loop-buffers",
    chapter: "dbms/relational-algebra-and-sql",
    type: "mcq",
    question:
      "Consider a join (relation algebra) between relations r(R) and s(S) using the nested loop method. There are 3 buffers each of size equal to disk block size, out of which one buffer is reserved for intermediate results. Assuming size(r(R)) < size(s(S)), the join will have fewer number of disk block accesses if",
    options: [
      "relation r(R) is in the outer loop.",
      "relation s(S) is in the outer loop.",
      "join selection factor between r(R) and s(S) is more than 0.5.",
      "join selection factor between r(R) and s(S) is less than 0.5.",
    ],
    answers: [0],
    explanation:
      "With one buffer per relation, block nested loop costs b(outer) + b(outer) × b(inner) block reads. The product term is the same either way, so the cost is lower when the smaller relation, r(R), is the outer one.",
    paper: "GATE CSE 2014 Set 3",
    year: 2014,
    marks: 1,
  },

  // ---- DBMS: functional dependencies and normalization ----
  {
    id: "gate-2014-1-key-of-r",
    chapter: "dbms/normalization",
    type: "mcq",
    question:
      "Consider the relation scheme R = {E, F, G, H, I, J, K, L, M, N} and the set of functional dependencies {{E, F} → {G}, {F} → {I, J}, {E, H} → {K, L}, {K} → {M}, {L} → {N}} on R. What is the key for R?",
    options: ["{E, F}", "{E, F, H}", "{E, F, H, K, L}", "{E}"],
    answers: [1],
    explanation:
      "E, F and H never appear on the right of any dependency, so every key must contain them. Their closure is everything: EF gives G, F gives I and J, EH gives K and L, then K gives M and L gives N. So {E, F, H} is the key.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2013-candidate-key-count",
    chapter: "dbms/normalization",
    type: "mcq",
    question:
      "Relation R has eight attributes ABCDEFGH. Fields of R contain only atomic values. F = {CH → G, A → BC, B → CFH, E → A, F → EG} is a set of functional dependencies (FDs) so that F+ is exactly the set of FDs that hold for R. How many candidate keys does the relation R have?",
    options: ["3", "4", "5", "6"],
    answers: [1],
    explanation:
      "D appears on no right-hand side, so it is in every key, and D alone is not enough. A, B, E and F each reach all the others through the cycle A → B → F → E → A, so AD, BD, ED and FD are keys. C, G and H do not lead back to the cycle (CH only gives G), so there are 4 candidate keys.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 2,
  },
  {
    id: "gate-2013-normal-form",
    chapter: "dbms/normalization",
    type: "mcq",
    question:
      "Relation R has eight attributes ABCDEFGH. Fields of R contain only atomic values. F = {CH → G, A → BC, B → CFH, E → A, F → EG} is a set of functional dependencies (FDs) so that F+ is exactly the set of FDs that hold for R. The relation R is",
    options: ["in 1NF, but not in 2NF.", "in 2NF, but not in 3NF.", "in 3NF, but not in BCNF.", "in BCNF."],
    answers: [0],
    explanation:
      "The candidate keys are AD, BD, ED and FD, so the prime attributes are A, B, D, E, F. A → BC makes C, a non-prime attribute, depend on only part of the key AD. That partial dependency breaks 2NF, and the values are atomic, so R is in 1NF but not 2NF.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 2,
  },

  // ---- DBMS: transactions and concurrency control ----
  {
    id: "gate-2014-1-conflict-serializable",
    chapter: "dbms/transactions",
    type: "mcq",
    question:
      "Consider the following four schedules due to three transactions (indicated by the subscript) using read and write on a data item x, denoted by r(x) and w(x) respectively. Which one of them is conflict serializable?",
    options: [
      "r1(x); r2(x); w1(x); r3(x); w2(x)",
      "r2(x); r1(x); w2(x); r3(x); w1(x)",
      "r3(x); r2(x); r1(x); w2(x); w1(x)",
      "r2(x); w2(x); r3(x); r1(x); w1(x)",
    ],
    answers: [3],
    explanation:
      "Draw the precedence graph. In the last schedule, w2 comes before r3, r1 and w1 (T2 → T3, T2 → T1) and r3 comes before w1 (T3 → T1): no cycle, so it is equivalent to T2, T3, T1. Each of the others has both T1 → T2 and T2 → T1, a cycle.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2016-1-acid",
    chapter: "dbms/transactions",
    type: "mcq",
    question: "Which one of the following is NOT a part of the ACID properties of database transactions?",
    options: ["Atomicity", "Consistency", "Isolation", "Deadlock-freedom"],
    answers: [3],
    explanation:
      "ACID stands for Atomicity, Consistency, Isolation and Durability. Freedom from deadlock is not one of them; locking schemes that give isolation can deadlock.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2016-2-schedule-aborts",
    chapter: "dbms/transactions",
    type: "mcq",
    question:
      "Consider the following database schedule with two transactions, T1 and T2.\nS = r2(X); r1(X); r2(Y); w1(X); r1(Y); w2(X); a1; a2\nwhere ri(Z) denotes a read operation by transaction Ti on a variable Z, wi(Z) denotes a write operation by Ti on a variable Z and ai denotes an abort by transaction Ti. Which one of the following statements about the above schedule is TRUE?",
    options: [
      "S is non-recoverable",
      "S is recoverable, but has a cascading abort",
      "S does not have a cascading abort",
      "S is strict",
    ],
    answers: [2],
    explanation:
      "Neither transaction reads a value the other wrote: both reads of X happen before w1(X), and nobody writes Y. So aborting one never forces the other to abort, and there is no cascading abort. S is not strict, because T2 overwrites X while T1, which wrote it, has not yet finished.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2015-2-consistency",
    chapter: "dbms/transactions",
    type: "mcq",
    question:
      "Consider the following transaction involving two bank accounts x and y.\nread(x); x := x − 50; write(x); read(y); y := y + 50; write(y)\nThe constraint that the sum of the accounts x and y should remain constant is that of",
    options: ["Atomicity", "Consistency", "Isolation", "Durability"],
    answers: [1],
    explanation:
      "A rule the data must satisfy before and after every transaction, such as the total balance staying the same, is a consistency constraint. Atomicity, isolation and durability are the mechanisms that help keep it.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2010-2pl-timestamp",
    chapter: "dbms/transactions",
    type: "mcq",
    question:
      "Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlock?\nI. 2-phase locking\nII. Time-stamp ordering",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answers: [1],
    explanation:
      "Both protocols give conflict serializable schedules. Two-phase locking can deadlock, because transactions wait for each other's locks. Timestamp ordering never waits: a transaction that would break the order is rolled back, so there is no deadlock.",
    paper: "GATE CSE 2010",
    year: 2010,
    marks: 1,
  },

  // ---- DBMS: file organization and indexing ----
  {
    id: "gate-2015-3-bplus-keys",
    chapter: "dbms/indexing",
    type: "nat",
    question:
      "Consider a B+ tree in which the search key is 12 bytes long, block size is 1024 bytes, record pointer is 10 bytes long and block pointer is 8 bytes long. The maximum number of keys that can be accommodated in each non-leaf node of the tree is ______.",
    options: [],
    answers: [],
    range: [50, 50],
    explanation:
      "A non-leaf node with n keys has n + 1 block pointers (record pointers live only in the leaves). We need 12n + 8(n + 1) ≤ 1024, so 20n ≤ 1016 and n ≤ 50.8. The maximum is 50.",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2016-2-bplus-balanced",
    chapter: "dbms/indexing",
    type: "mcq",
    question: "B+ Trees are considered BALANCED because",
    options: [
      "the lengths of the paths from the root to all leaf nodes are all equal.",
      "the lengths of the paths from the root to all leaf nodes differ from each other by at most 1.",
      "the number of children of any two non-leaf sibling nodes differ by at most 1.",
      "the number of records in any two leaf nodes differ by at most 1.",
    ],
    answers: [0],
    explanation:
      "A B+ tree grows and shrinks only at the root (by splitting or merging nodes), so every leaf is always at the same depth. Node fill and record counts can vary within the allowed limits.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2013-clustered-index",
    chapter: "dbms/indexing",
    type: "mcq",
    question: "An index is clustered, if",
    options: [
      "it is on a set of fields that form a candidate key.",
      "it is on a set of fields that include the primary key.",
      "the data records of the file are organized in the same order as the data entries of the index.",
      "the data records of the file are organized not in the same order as the data entries of the index.",
    ],
    answers: [2],
    explanation:
      "Clustering is about physical order: the records are stored sorted the same way as the index entries, so a range of keys maps to neighbouring blocks. It does not depend on whether the fields form a key.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 1,
  },
  {
    id: "gate-2008-clustering-index-fields",
    chapter: "dbms/indexing",
    type: "mcq",
    question: "A clustering index is defined on the fields which are of type",
    options: ["non-key and ordering", "non-key and non-ordering", "key and ordering", "key and non-ordering"],
    answers: [0],
    explanation:
      "A clustering index is built on the field the file is sorted by (ordering) when that field is not a key, so several records share each value. An index on an ordering key field is called a primary index instead.",
    paper: "GATE CSE 2008",
    year: 2008,
    marks: 1,
  },

  // ---- Theory of Computation: regular languages and finite automata ----
  {
    id: "gate-2015-min-dfa-ends-10",
    chapter: "theory-of-computation/regular-languages",
    type: "nat",
    question:
      "The number of states in the minimal deterministic finite automaton corresponding to the regular expression (0 + 1)*(10) is ______.",
    options: [],
    answers: [],
    range: [3, 3],
    explanation:
      "The language is all binary strings ending in 10. The DFA only has to remember how much of the suffix 10 it has just seen: nothing useful, a final 1, or a final 10 (accepting). These three states are distinguishable, so the minimum is 3.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2017-min-dfa-w1aw2",
    chapter: "theory-of-computation/regular-languages",
    type: "nat",
    question:
      "The minimum possible number of states of a deterministic finite automaton that accepts the regular language L = {w1 a w2 | w1, w2 ∈ {a, b}*, |w1| = 2, |w2| ≥ 3} is ______.",
    options: [],
    answers: [],
    range: [8, 8],
    explanation:
      "Read any two symbols (states q0, q1, q2). The third symbol must be a: on a go to q3, on b go to a dead state. Then count at least three more symbols (q4, q5, q6), with q6 accepting and looping on both symbols. That is 7 states plus the dead state: 8.",
    paper: "GATE CSE 2017",
    year: 2017,
    marks: 2,
  },
  {
    id: "gate-2016-2-grammar-regular",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question:
      "Language L1 is defined by the grammar: S1 → aS1b | ε\nLanguage L2 is defined by the grammar: S2 → abS2 | ε\nConsider the following statements:\n(P) L1 is regular\n(Q) L2 is regular\nWhich one of the following is TRUE?",
    options: ["Both P and Q are true", "P is true and Q is false", "P is false and Q is true", "Both P and Q are false"],
    answers: [2],
    explanation:
      "L1 = {aⁿbⁿ | n ≥ 0}, which needs to count and is not regular. L2 = (ab)*, which is regular. So P is false and Q is true.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2016-1-regex-00-and-11",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question:
      "Which one of the following regular expressions represents the language: the set of all binary strings having two consecutive 0s and two consecutive 1s?",
    options: [
      "(0 + 1)*0011(0 + 1)* + (0 + 1)*1100(0 + 1)*",
      "(0 + 1)*(00(0 + 1)*11 + 11(0 + 1)*00)(0 + 1)*",
      "(0 + 1)*00(0 + 1)* + (0 + 1)*11(0 + 1)*",
      "00(0 + 1)*11 + 11(0 + 1)*00",
    ],
    answers: [1],
    explanation:
      "The string needs a 00 and an 11 somewhere, in either order, with anything around and between them. Option B says exactly that. Option A forces them to be adjacent, so it misses strings like 001011; option C needs only one of them, and option D forces the string to start and end with them.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2014-count-110-011",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question:
      "Let L1 = {w ∈ {0, 1}* | w has at least as many occurrences of (110)'s as (011)'s}.\nLet L2 = {w ∈ {0, 1}* | w has at least as many occurrences of (000)'s as (111)'s}.\nWhich one of the following is TRUE?",
    options: [
      "L1 is regular but not L2",
      "L2 is regular but not L1",
      "Both L1 and L2 are regular",
      "Neither L1 nor L2 are regular",
    ],
    answers: [0],
    explanation:
      "Occurrences of 110 and 011 can never differ by more than one: between two 110s there must be a 011 and vice versa, so the difference depends only on how the string starts and ends, which a DFA can track. Counts of 000 and 111 are independent (0ⁿ1ᵐ can have any of each), so comparing them needs unbounded counting and L2 is not regular.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2013-empty-set-star",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question: "Consider the languages L1 = ∅ and L2 = {a}. Which one of the following represents L1 L2* ∪ L1*?",
    options: ["{ε}", "∅", "a*", "{ε, a}"],
    answers: [0],
    explanation:
      "Concatenating with the empty language gives the empty language, so L1 L2* = ∅. The star of any language contains ε, and ∅* = {ε}. The union is {ε}.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 1,
  },
  {
    id: "gate-2020-regular-closure",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question:
      "Consider the following statements.\nI. If L1 ∪ L2 is regular, then both L1 and L2 must be regular.\nII. The class of regular languages is closed under infinite union.\nWhich of the above statements is/are TRUE?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answers: [3],
    explanation:
      "I is false: take L1 = {aⁿbⁿ} and L2 = its complement; their union is Σ*, which is regular. II is false: every language is an infinite union of single strings, each regular, and {aⁿbⁿ} = ∪ {aⁿbⁿ} is not regular.",
    paper: "GATE CSE 2020",
    year: 2020,
    marks: 1,
  },
  {
    id: "gate-2019-not-regular",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question: "If L is a regular language over Σ = {a, b}, which one of the following languages is NOT regular?",
    options: ["L · L^R = {xy | x ∈ L, y^R ∈ L}", "{ww^R | w ∈ L}", "Prefix(L) = {x ∈ Σ* | ∃y ∈ Σ* such that xy ∈ L}", "Suffix(L) = {y ∈ Σ* | ∃x ∈ Σ* such that xy ∈ L}"],
    answers: [1],
    explanation:
      "Reversal, concatenation, prefixes and suffixes all keep a language regular. {ww^R | w ∈ L} ties the second half to the first: with L = Σ* it is the even-length palindromes, which are not regular.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 1,
  },
  {
    id: "gate-2015-which-regular",
    chapter: "theory-of-computation/regular-languages",
    type: "mcq",
    question:
      "Which of the following languages is/are regular?\nL1: {wxw^R | w, x ∈ {a, b}* and |w|, |x| > 0}, w^R is the reverse of string w\nL2: {aⁿbᵐ | m ≠ n and m, n ≥ 0}\nL3: {aᵖbᵠcʳ | p, q, r ≥ 0}",
    options: ["L1 and L3 only", "L1 only", "L2 only", "L2 and L3 only"],
    answers: [0],
    explanation:
      "In L1, x can absorb everything except one symbol at each end, so L1 is just the strings of length at least 3 that start and end with the same symbol: regular. L3 = a*b*c* is regular. L2 is not regular: if it were, its complement intersected with a*b* would be regular, but that is {aⁿbⁿ}.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 2,
  },

  // ---- Theory of Computation: context-free languages and PDA ----
  {
    id: "gate-2017-1-grammar-language",
    chapter: "theory-of-computation/context-free-languages",
    type: "mcq",
    question:
      "Consider the following context-free grammar over the alphabet Σ = {a, b, c} with S as the start symbol:\nS → abScT | abcT\nT → bT | b\nWhich one of the following represents the language generated by the above grammar?",
    options: [
      "{(ab)ⁿ(cb)ⁿ | n ≥ 1}",
      "{(ab)ⁿ cb^m1 cb^m2 … cb^mn | n, m1, m2, …, mn ≥ 1}",
      "{(ab)ⁿ(cbᵐ)ⁿ | m, n ≥ 1}",
      "{(ab)ⁿ(cbⁿ)ᵐ | m, n ≥ 1}",
    ],
    answers: [1],
    explanation:
      "Each use of S adds one ab at the front and one cT at the back, so n copies of ab are matched by n copies of cT. Each T independently becomes b⁺, so every block after a c has its own count of b's: cb^m1 … cb^mn.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2014-3-dcfl",
    chapter: "theory-of-computation/context-free-languages",
    type: "mcq",
    question:
      "Consider the following languages over the alphabet Σ = {0, 1, c}:\nL1 = {0ⁿ1ⁿ | n ≥ 0}\nL2 = {wcw^r | w ∈ {0, 1}*}\nL3 = {ww^r | w ∈ {0, 1}*}\nHere, w^r is the reverse of the string w. Which of these languages are deterministic Context-free languages?",
    options: ["None of the languages", "Only L1", "Only L1 and L2", "All the three languages"],
    answers: [2],
    explanation:
      "L1 is accepted deterministically by pushing 0s and popping on 1s. In L2 the c marks the middle, so a DPDA knows when to switch from pushing to popping. L3 has no marker: the machine must guess the middle, which needs nondeterminism.",
    paper: "GATE CSE 2014 Set 3",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2018-which-cfl",
    chapter: "theory-of-computation/context-free-languages",
    type: "mcq",
    question:
      "Consider the following languages:\nI. {aᵐbⁿcᵖdᵠ | m + p = n + q, where m, n, p, q ≥ 0}\nII. {aᵐbⁿcᵖdᵠ | m = n and p = q, where m, n, p, q ≥ 0}\nIII. {aᵐbⁿcᵖdᵠ | m = n = p and p ≠ q, where m, n, p, q ≥ 0}\nIV. {aᵐbⁿcᵖdᵠ | mn = p + q, where m, n, p, q ≥ 0}\nWhich of the languages above are context-free?",
    options: ["I and IV only", "I and II only", "II and III only", "II and IV only"],
    answers: [1],
    explanation:
      "I: push for a, pop for b (or push the excess), and do the same with c and d against what remains: one stack suffices. II is two independent aⁿbⁿ blocks. III needs m = n = p, three equal counts, which is not context-free, and IV needs a product, which is not context-free either.",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 2,
  },
  {
    id: "gate-2017-grammar-m-greater-n",
    chapter: "theory-of-computation/context-free-languages",
    type: "mcq",
    question:
      "Identify the language generated by the following grammar, where S is the start variable.\nS → XY\nX → aX | a\nY → aYb | ε",
    options: [
      "{aᵐbⁿ | m ≥ n, n > 0}",
      "{aᵐbⁿ | m ≥ n, n ≥ 0}",
      "{aᵐbⁿ | m > n, n ≥ 0}",
      "{aᵐbⁿ | m > n, n > 0}",
    ],
    answers: [2],
    explanation:
      "X gives a⁺ (at least one a) and Y gives aᵏbᵏ for k ≥ 0. Together that is aʲ⁺ᵏbᵏ with j ≥ 1, so there are strictly more a's than b's and the number of b's can be 0.",
    paper: "GATE CSE 2017",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2013-false-statement-l1-l2",
    chapter: "theory-of-computation/context-free-languages",
    type: "mcq",
    question:
      "Consider the following languages.\nL1 = {0ᵖ1ᵠ0ʳ | p, q, r ≥ 0}\nL2 = {0ᵖ1ᵠ0ʳ | p, q, r ≥ 0, p ≠ r}\nWhich one of the following statements is FALSE?",
    options: [
      "L2 is context-free.",
      "L1 ∩ L2 is context-free.",
      "Complement of L2 is recursive.",
      "Complement of L1 is context-free but not regular.",
    ],
    answers: [3],
    explanation:
      "L1 = 0*1*0* is regular, so its complement is regular too, which makes D false. L2 is context-free (push the first 0s, skip the 1s, pop on the last 0s and require a mismatch), L1 ∩ L2 = L2, and every context-free language and its complement are recursive.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 2,
  },
  {
    id: "gate-2017-1-cfl-closure",
    chapter: "theory-of-computation/context-free-languages",
    type: "mcq",
    question:
      "Let L1, L2 be any two context-free languages and R be any regular language. Then which of the following is/are CORRECT?\nI. L1 ∪ L2 is context-free\nII. L1' (complement of L1) is context-free\nIII. L1 − R is context-free\nIV. L1 ∩ L2 is context-free",
    options: ["I, II and IV only", "I and III only", "II and IV only", "I only"],
    answers: [1],
    explanation:
      "Context-free languages are closed under union (I). L1 − R = L1 ∩ R', and the intersection of a context-free language with a regular one is context-free (III). They are not closed under complement (II) or intersection (IV): aⁿbⁿcᵐ ∩ aᵐbⁿcⁿ = aⁿbⁿcⁿ.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },

  // ---- Theory of Computation: Turing machines and decidability ----
  {
    id: "gate-2015-decidable-np",
    chapter: "theory-of-computation/turing-machines",
    type: "mcq",
    question:
      "Consider the following statements.\nI. The complement of every Turing decidable language is Turing decidable\nII. There exists some language which is in NP but is not Turing decidable\nIII. If L is a language in NP, L is Turing decidable\nWhich of the above statements is/are true?",
    options: ["Only II", "Only III", "Only I and II", "Only I and III"],
    answers: [3],
    explanation:
      "I: a decider that always halts can swap its accept and reject answers. III: a language in NP is decided by trying every certificate of polynomial length, which always halts. So every NP language is decidable and II is false.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-1-mapping-reduction",
    chapter: "theory-of-computation/turing-machines",
    type: "mcq",
    question:
      "Let A ≤m B denote that language A is mapping reducible (also known as many-to-one reducible) to language B. Which one of the following is FALSE?",
    options: [
      "If A ≤m B and B is recursive then A is recursive.",
      "If A ≤m B and A is undecidable then B is undecidable.",
      "If A ≤m B and B is recursively enumerable then A is recursively enumerable.",
      "If A ≤m B and B is not recursively enumerable then A is not recursively enumerable.",
    ],
    answers: [3],
    explanation:
      "A reduction carries easiness from B down to A (A, C) and hardness from A up to B (B). D tries to carry hardness from B down to A, which does not follow: any decidable A reduces to some non-RE B, for example.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2016-2-language-classes",
    chapter: "theory-of-computation/turing-machines",
    type: "mcq",
    question:
      "Consider the following types of languages: L1: Regular, L2: Context-free, L3: Recursive, L4: Recursively enumerable. Which of the following is/are TRUE?\nI. L3' ∪ L4 is recursively enumerable\nII. L2' ∪ L3 is recursive\nIII. L1* ∩ L2 is context-free\nIV. L1 ∪ L2' is context-free",
    options: ["I only", "I and III only", "I and IV only", "I, II and III only"],
    answers: [3],
    explanation:
      "I: the complement of a recursive language is recursive, hence RE, and RE is closed under union. II: the complement of a context-free language is recursive, and recursive languages are closed under union. III: L1* is regular, and regular ∩ context-free is context-free. IV fails because the complement of a context-free language need not be context-free.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 2,
  },
  {
    id: "gate-2013-undecidable",
    chapter: "theory-of-computation/turing-machines",
    type: "mcq",
    question:
      "Which of the following is/are undecidable?\n1. G is a CFG. Is L(G) = ∅?\n2. G is a CFG. Is L(G) = Σ*?\n3. M is a Turing machine. Is L(M) regular?\n4. A is a DFA and N is an NFA. Is L(A) = L(N)?",
    options: ["3 only", "3 and 4 only", "1, 2 and 3 only", "2 and 3 only"],
    answers: [3],
    explanation:
      "Emptiness of a CFG is decidable (check whether the start symbol can derive a terminal string), and equivalence of finite automata is decidable (convert and minimize). Whether a CFG generates everything is undecidable, and so is whether a Turing machine's language is regular (Rice's theorem).",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 1,
  },
  {
    id: "gate-2014-cfg-ambiguous",
    chapter: "theory-of-computation/turing-machines",
    type: "mcq",
    question: "Which one of the following problems is undecidable?",
    options: [
      "Deciding if a given context-free grammar is ambiguous.",
      "Deciding if a given string is generated by a given context-free grammar.",
      "Deciding if the language generated by a given context-free grammar is empty.",
      "Deciding if the language generated by a given context-free grammar is finite.",
    ],
    answers: [0],
    explanation:
      "Membership (CYK parsing), emptiness and finiteness are all decidable for context-free grammars. Ambiguity is undecidable; it can be proved by reduction from the Post correspondence problem.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },

  // ---- Algorithms: asymptotic analysis ----
  {
    id: "gate-2015-sum-of-cubes",
    chapter: "algorithms/asymptotic-analysis",
    type: "mcq",
    question:
      "Consider the equality Σ (i = 0 to n) i³ = X and the following choices for X:\nI. Θ(n⁴)\nII. Θ(n⁵)\nIII. O(n⁵)\nIV. Ω(n³)\nThe equality above remains correct if X is replaced by",
    options: ["Only I", "Only II", "I or III or IV but not II", "II or III or IV but not I"],
    answers: [2],
    explanation:
      "The sum is (n(n + 1)/2)², which is Θ(n⁴). A Θ(n⁴) function is also O(n⁵) (an upper bound) and Ω(n³) (a lower bound), but it is not Θ(n⁵).",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2008-increasing-order",
    chapter: "algorithms/asymptotic-analysis",
    type: "mcq",
    question:
      "Arrange the following functions in increasing asymptotic order:\nA. n^(1/3)\nB. eⁿ\nC. n^(7/4)\nD. n log⁹n\nE. 1.0000001ⁿ",
    options: ["A, D, C, E, B", "D, A, C, E, B", "A, C, D, E, B", "A, C, D, B, E"],
    answers: [0],
    explanation:
      "Polynomials come first, ordered by exponent: n^(1/3) < n log⁹n (a power of log grows slower than any extra n^ε) < n^(7/4). Any exponential beats every polynomial, and a larger base wins: 1.0000001ⁿ < eⁿ.",
    paper: "GATE CSE 2008",
    year: 2008,
    marks: 2,
  },
  {
    id: "gate-2015-fun1-return",
    chapter: "algorithms/asymptotic-analysis",
    type: "mcq",
    question:
      "Consider the following C function.\nint fun1(int n) {\n    int i, j, k, p, q = 0;\n    for (i = 1; i < n; ++i) {\n        p = 0;\n        for (j = n; j > 1; j = j / 2)\n            ++p;\n        for (k = 1; k < p; k = k * 2)\n            ++q;\n    }\n    return q;\n}\nWhich one of the following most closely approximates the return value of the function fun1?",
    options: ["n³", "n (log n)²", "n log n", "n log(log n)"],
    answers: [3],
    explanation:
      "The j loop halves n each time, so p ends at about log n. The k loop doubles up to p, adding about log p = log log n to q. That happens for each of the n − 1 values of i, so q ≈ n log log n.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 2,
  },
  {
    id: "gate-2014-multiplication-count",
    chapter: "algorithms/asymptotic-analysis",
    type: "mcq",
    question:
      "Consider the following pseudo code. What is the total number of multiplications to be performed?\nD = 2\nfor i = 1 to n do\n    for j = i to n do\n        for k = j + 1 to n do\n            D = D * 3",
    options: [
      "Half of the product of the 3 consecutive integers.",
      "One-third of the product of the 3 consecutive integers.",
      "One-sixth of the product of the 3 consecutive integers.",
      "None of the above.",
    ],
    answers: [2],
    explanation:
      "For fixed i and j the inner loop runs n − j times. Each j is reached by i = 1 … j, so the total is Σ j(n − j) for j = 1 to n, which equals (n − 1) n (n + 1) / 6: one-sixth of the product of three consecutive integers.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },

  // ---- Algorithms: recurrence relations ----
  {
    id: "gate-2015-recurrence-2t-log",
    chapter: "algorithms/recurrences",
    type: "mcq",
    question:
      "Which one of the following correctly determines the solution of the recurrence relation with T(1) = 1?\nT(n) = 2T(n/2) + log n",
    options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"],
    answers: [0],
    explanation:
      "Master theorem: a = 2, b = 2, so n^(log_b a) = n. The extra work log n is O(n^(1 − ε)), polynomially smaller than n, so the leaves dominate and T(n) = Θ(n).",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2017-recurrence-sqrt",
    chapter: "algorithms/recurrences",
    type: "mcq",
    question:
      "Consider the recurrence function\nT(n) = 2T(√n) + 1, for n > 2\nT(n) = 2, for 0 < n ≤ 2\nThen T(n) in terms of Θ notation is",
    options: ["Θ(log log n)", "Θ(log n)", "Θ(√n)", "Θ(n)"],
    answers: [1],
    explanation:
      "Substitute n = 2ᵐ and S(m) = T(2ᵐ): S(m) = 2S(m/2) + 1, which is Θ(m) by the master theorem. Since m = log n, T(n) = Θ(log n).",
    paper: "GATE CSE 2017",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2016-1-no-consecutive-ones",
    chapter: "algorithms/recurrences",
    type: "mcq",
    question:
      "Let aₙ be the number of n-bit strings that do NOT contain two consecutive 1s. Which one of the following is the recurrence relation for aₙ?",
    options: [
      "aₙ = aₙ₋₁ + 2aₙ₋₂",
      "aₙ = aₙ₋₁ + aₙ₋₂",
      "aₙ = 2aₙ₋₁ + aₙ₋₂",
      "aₙ = 2aₙ₋₁ + 2aₙ₋₂",
    ],
    answers: [1],
    explanation:
      "Look at the last bit. If it is 0, the first n − 1 bits can be any valid string: aₙ₋₁ ways. If it is 1, the bit before must be 0, and the first n − 2 bits are any valid string: aₙ₋₂ ways. So aₙ = aₙ₋₁ + aₙ₋₂ (a Fibonacci recurrence).",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },

  // ---- Algorithms: divide and conquer ----
  {
    id: "gate-2014-1-min-max-comparisons",
    chapter: "algorithms/divide-and-conquer",
    type: "nat",
    question: "The minimum number of comparisons required to find the minimum and the maximum of 100 numbers is ______.",
    options: [],
    answers: [],
    range: [148, 148],
    explanation:
      "Compare the numbers in 50 pairs (50 comparisons). The 50 smaller ones compete for the minimum (49 comparisons) and the 50 larger ones for the maximum (49 comparisons). Total 50 + 49 + 49 = 148, which is ⌈3n/2⌉ − 2.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2015-2-neither-max-nor-min",
    chapter: "algorithms/divide-and-conquer",
    type: "mcq",
    question:
      "An unordered list contains n distinct elements. The number of comparisons to find an element in this list that is neither maximum nor minimum is",
    options: ["Θ(n log n)", "Θ(n)", "Θ(log n)", "Θ(1)"],
    answers: [3],
    explanation:
      "Take any three elements and find their middle one with at most 3 comparisons. Since the elements are distinct, the middle of three can be neither the overall maximum nor the overall minimum. The work does not depend on n.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2008-majority-sorted",
    chapter: "algorithms/divide-and-conquer",
    type: "mcq",
    question:
      "The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is",
    options: ["Θ(n)", "Θ(log n)", "Θ(log* n)", "Θ(1)"],
    answers: [1],
    explanation:
      "Any value that fills more than half of a sorted array must occupy the middle position, so the only candidate is A[n/2]. Binary search for its first occurrence i (Θ(log n)), then check whether A[i + n/2] still equals it.",
    paper: "GATE CSE 2008",
    year: 2008,
    marks: 2,
  },

  // ---- Algorithms: sorting and searching ----
  {
    id: "gate-2016-already-sorted",
    chapter: "algorithms/sorting-and-searching",
    type: "mcq",
    question:
      "Assume that the algorithms considered here sort the input sequences in ascending order. If the input is already in ascending order, which of the following are TRUE?\nI. Quicksort runs in Θ(n²) time\nII. Bubblesort runs in Θ(n²) time\nIII. Mergesort runs in Θ(n) time\nIV. Insertion sort runs in Θ(n) time",
    options: ["I and II only", "I and III only", "II and IV only", "I and IV only"],
    answers: [3],
    explanation:
      "Quicksort with the first or last element as pivot splits sorted input into sizes 0 and n − 1 every time: Θ(n²). Insertion sort makes one comparison per element: Θ(n). Bubble sort with the usual early exit stops after one pass, Θ(n), and merge sort always takes Θ(n log n).",
    paper: "GATE CSE 2016",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2014-central-pivot",
    chapter: "algorithms/sorting-and-searching",
    type: "mcq",
    question:
      "You have an array of n elements. Suppose you implement quicksort by always choosing the central element of the array as the pivot. Then the tightest upper bound for the worst case performance is",
    options: ["O(n²)", "O(n log n)", "Θ(n log n)", "O(n³)"],
    answers: [0],
    explanation:
      "The middle position is not the median value. An adversary can arrange the input so the central element is always the smallest or largest remaining, giving splits of 0 and n − 1 and Θ(n²) time.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2014-1-quicksort-comparisons",
    chapter: "algorithms/sorting-and-searching",
    type: "mcq",
    question:
      "Let P be a quick sort program to sort numbers in ascending order using the first element as pivot. Let t1 and t2 be the number of comparisons made by P for the inputs {1, 2, 3, 4, 5} and {4, 1, 5, 3, 2} respectively. Which one of the following holds?",
    options: ["t1 = 5", "t1 < t2", "t1 > t2", "t1 = t2"],
    answers: [2],
    explanation:
      "Sorted input is the worst case for a first-element pivot: 4 + 3 + 2 + 1 = 10 comparisons. For {4, 1, 5, 3, 2} the pivot 4 splits the rest into three smaller numbers and {5} after 4 comparisons, and sorting three numbers takes at most 2 + 1 more: at most 7 in total. So t1 > t2.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2013-selection-sort-swaps",
    chapter: "algorithms/sorting-and-searching",
    type: "mcq",
    question:
      "Which one of the following is the tightest upper bound that represents the number of swaps required to sort n numbers using selection sort?",
    options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"],
    answers: [1],
    explanation:
      "Selection sort makes Θ(n²) comparisons, but each pass ends with at most one swap that puts the minimum in place. That is at most n − 1 swaps: O(n).",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 1,
  },
  {
    id: "gate-2015-mergesort-scaling",
    chapter: "algorithms/sorting-and-searching",
    type: "mcq",
    question:
      "Assume that a mergesort algorithm in the worst case takes 30 seconds for an input of size 64. Which of the following most closely approximates the maximum input size of a problem that can be solved in 6 minutes?",
    options: ["256", "512", "1024", "2048"],
    answers: [1],
    explanation:
      "Mergesort takes c · n log n. For n = 64: c · 64 · 6 = 30, so c = 30/384. In 360 seconds: n log n = 360 × 384 / 30 = 4608. n = 512 gives 512 × 9 = 4608 exactly.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 2,
  },

  // ---- Algorithms: greedy algorithms ----
  {
    id: "gate-2017-2-huffman-length",
    chapter: "algorithms/greedy",
    type: "nat",
    question:
      "A message is made up entirely of characters from the set X = {P, Q, R, S, T}. The table of probabilities for each of the characters is shown below:\nCharacter  Probability\nP          0.22\nQ          0.34\nR          0.17\nS          0.19\nT          0.08\nIf a message of 100 characters over X is encoded using Huffman coding, then the expected length of the encoded message in bits is ______.",
    options: [],
    answers: [],
    range: [225, 225],
    explanation:
      "Merge the two smallest each time: T + R = 0.25, then S + P = 0.41, then 0.25 + Q = 0.59, then 0.41 + 0.59 = 1. Code lengths: P, Q and S get 2 bits, R and T get 3. Average = 2(0.22 + 0.34 + 0.19) + 3(0.17 + 0.08) = 1.5 + 0.75 = 2.25 bits, so 100 characters take 225 bits.",
    paper: "GATE CSE 2017 Set 2",
    year: 2017,
    marks: 2,
  },
  {
    id: "gate-2016-1-increase-weights",
    chapter: "algorithms/greedy",
    type: "mcq",
    question:
      "Let G be a weighted connected undirected graph with distinct positive edge weights. If every edge weight is increased by the same value, then which of the following statements is/are TRUE?\n(P) Minimum spanning tree of G does not change\n(Q) Shortest path between any pair of vertices does not change",
    options: ["P only", "Q only", "Neither P nor Q", "Both P and Q"],
    answers: [0],
    explanation:
      "Adding the same amount to every edge keeps their order, and Kruskal's algorithm depends only on the order, so the MST is the same. Shortest paths can change: a path with more edges grows more. Two edges of weight 1 (total 2) lose to one edge of weight 3 once each edge gains 2 (6 against 5).",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2015-3-mst-plus-five",
    chapter: "algorithms/greedy",
    type: "nat",
    question:
      "Let G be a connected undirected graph of 100 vertices and 300 edges. The weight of a minimum spanning tree of G is 500. When the weight of each edge of G is increased by five, the weight of a minimum spanning tree becomes ______.",
    options: [],
    answers: [],
    range: [995, 995],
    explanation:
      "Every spanning tree of 100 vertices has 99 edges, so each tree's weight rises by exactly 99 × 5 = 495 and the same tree stays minimum. The new weight is 500 + 495 = 995.",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 1,
  },

  // ---- Algorithms: dynamic programming ----
  {
    id: "gate-2014-2-shortcut-yz",
    chapter: "algorithms/dynamic-programming",
    type: "nat",
    question:
      "Suppose you want to move from 0 to 100 on the number line. In each step, you either move right by a unit distance or you take a shortcut. A shortcut is simply a pre-specified pair of integers i, j with i < j. Given a shortcut i, j if you are at position i on the number line, you may directly move to j. Suppose T(k) denotes the smallest number of steps needed to move from k to 100. Suppose further that there is at most 1 shortcut involving any number, and in particular from 9 there is a shortcut to 15. Let y and z be such that T(9) = 1 + min(T(y), T(z)). Then the value of the product yz is ______.",
    options: [],
    answers: [],
    range: [150, 150],
    explanation:
      "From 9 there are exactly two moves: one unit step to 10 or the shortcut to 15. So T(9) = 1 + min(T(10), T(15)), giving y × z = 10 × 15 = 150.",
    paper: "GATE CSE 2014 Set 2",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2016-2-matrix-chain",
    chapter: "algorithms/dynamic-programming",
    type: "nat",
    question:
      "Let A1, A2, A3, and A4 be four matrices of dimensions 10 × 5, 5 × 20, 20 × 10, and 10 × 5, respectively. The minimum number of scalar multiplications required to find the product A1A2A3A4 using the basic matrix multiplication method is ______.",
    options: [],
    answers: [],
    range: [1500, 1500],
    explanation:
      "Try the bracketings. A1((A2A3)A4): A2A3 costs 5·20·10 = 1000 (giving 5 × 10), times A4 costs 5·10·5 = 250 (5 × 5), and A1 times that costs 10·5·5 = 250. Total 1500. Every other order costs more, for example (A1A2)(A3A4) = 1000 + 1000 + 1000 = 3000.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 2,
  },
  {
    id: "gate-2014-2-lcs-count",
    chapter: "algorithms/dynamic-programming",
    type: "nat",
    question:
      "Consider two strings A = \"qpqrr\" and B = \"pqprqrp\". Let x be the length of the longest common subsequence (not necessarily contiguous) between A and B and let y be the number of such longest common subsequences between A and B. Then x + 10y = ______.",
    options: [],
    answers: [],
    range: [34, 34],
    explanation:
      "The LCS length is 4 (A has 5 characters and no common subsequence of length 5 exists). The distinct longest common subsequences are qpqr, qprr and pqrr, so y = 3. x + 10y = 4 + 30 = 34.",
    paper: "GATE CSE 2014 Set 2",
    year: 2014,
    marks: 2,
  },

  // ---- Algorithms: graph algorithms ----
  {
    id: "gate-2014-1-dfs-adjacency-matrix",
    chapter: "algorithms/graph-algorithms",
    type: "mcq",
    question:
      "Let G be a graph with n vertices and m edges. What is the tightest upper bound on the running time of Depth First Search on G, when G is represented as an adjacency matrix?",
    options: ["Θ(n)", "Θ(n + m)", "Θ(n²)", "Θ(m²)"],
    answers: [2],
    explanation:
      "With an adjacency matrix, finding the neighbours of a vertex means scanning its whole row of n entries. DFS does this once for each of the n vertices: Θ(n²), whatever the number of edges.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2008-connected-components",
    chapter: "algorithms/graph-algorithms",
    type: "mcq",
    question:
      "The most efficient algorithm for finding the number of connected components in an undirected graph on n vertices and m edges has time complexity",
    options: ["Θ(n)", "Θ(m)", "Θ(m + n)", "Θ(mn)"],
    answers: [2],
    explanation:
      "Run BFS or DFS from every unvisited vertex and count how many searches start. With adjacency lists that touches every vertex and edge once: Θ(m + n). Neither term can be dropped, since there may be no edges or far more edges than vertices.",
    paper: "GATE CSE 2008",
    year: 2008,
    marks: 1,
  },
  {
    id: "gate-2016-2-bfs-binary-tree",
    chapter: "algorithms/graph-algorithms",
    type: "nat",
    question:
      "Breadth First Search (BFS) is started on a binary tree beginning from the root vertex. There is a vertex t at a distance four from the root. If t is the n-th vertex in this BFS traversal, then the maximum possible value of n is ______.",
    options: [],
    answers: [],
    range: [31, 31],
    explanation:
      "BFS visits the tree level by level. In the worst case levels 0 to 3 are full (1 + 2 + 4 + 8 = 15 vertices) and t is the last of the 16 vertices at level 4. So t can be the 31st vertex.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2015-1-bfs-non-tree-edge",
    chapter: "algorithms/graph-algorithms",
    type: "mcq",
    question:
      "Let G = (V, E) be a simple undirected graph, and s be a particular vertex in it called the source. For x ∈ V, let d(x) denote the shortest distance in G from s to x. A breadth first search (BFS) is performed starting at s. Let T be the resultant BFS tree. If (u, v) is an edge of G that is not in T, then which one of the following CANNOT be the value of d(u) − d(v)?",
    options: ["−1", "0", "1", "2"],
    answers: [3],
    explanation:
      "If u and v are adjacent, a path to one gives a path to the other one edge longer, so |d(u) − d(v)| ≤ 1 for every edge. The values −1, 0 and 1 can all occur for non-tree edges; 2 never can.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 2,
  },

  // ---- Computer Organization: instructions and addressing modes ----
  {
    id: "gate-2016-2-immediate-bits",
    chapter: "computer-organization/instructions-and-addressing",
    type: "nat",
    question:
      "A processor has 40 distinct instructions and 24 general purpose registers. A 32-bit instruction word has an opcode, two register operands and an immediate operand. The number of bits available for the immediate operand field is ______.",
    options: [],
    answers: [],
    range: [16, 16],
    explanation:
      "40 instructions need a 6-bit opcode and 24 registers need 5 bits each. That uses 6 + 5 + 5 = 16 bits, leaving 32 − 16 = 16 bits for the immediate.",
    paper: "GATE CSE 2016 Set 2",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2014-1-max-immediate",
    chapter: "computer-organization/instructions-and-addressing",
    type: "nat",
    question:
      "A machine has a 32-bit architecture, with 1-word long instructions. It has 64 registers, each of which is 32 bits long. It needs to support 45 instructions, which have an immediate operand in addition to two register operands. Assuming that the immediate operand is an unsigned integer, the maximum value of the immediate operand is ______.",
    options: [],
    answers: [],
    range: [16383, 16383],
    explanation:
      "45 instructions need a 6-bit opcode, and 64 registers need 6 bits per register operand. 6 + 6 + 6 = 18 bits, leaving 14 bits for the immediate. The largest unsigned 14-bit value is 2¹⁴ − 1 = 16383.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2018-expanding-opcode",
    chapter: "computer-organization/instructions-and-addressing",
    type: "nat",
    question:
      "A processor has 16 integer registers (R0, R1, …, R15) and 64 floating point registers (F0, F1, …, F63). It uses a 2-byte instruction format. There are four categories of instructions: Type-1, Type-2, Type-3 and Type-4. Type-1 category consists of four instructions, each with 3 integer register operands (3Rs). Type-2 category consists of eight instructions, each with 2 floating point register operands (2Fs). Type-3 category consists of fourteen instructions, each with one integer register operand and one floating point register operand (1R+1F). Type-4 category consists of N instructions, each with a floating point register operand (1F). The maximum value of N is ______.",
    options: [],
    answers: [],
    range: [32, 32],
    explanation:
      "Count encodings out of 2¹⁶ = 65536. Type-1 uses 4 × 2¹² = 16384 (three 4-bit registers). Type-2 uses 8 × 2¹² = 32768 (two 6-bit registers). Type-3 uses 14 × 2¹⁰ = 14336 (4 + 6 bits). That leaves 65536 − 63488 = 2048 encodings, and each Type-4 instruction needs 2⁶ = 64 of them: N = 32.",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 2,
  },
  {
    id: "gate-2017-1-branch-offset",
    chapter: "computer-organization/instructions-and-addressing",
    type: "nat",
    question:
      "Consider a RISC machine where each instruction is exactly 4 bytes long. Conditional and unconditional branch instructions use PC-relative addressing mode with Offset specified in bytes to the target location of the branch instruction. Further the Offset is always with respect to the address of the next instruction in the program sequence. Consider the following instruction sequence\nInstr. No.  Instruction\ni:          add R2, R3, R4\ni + 1:      sub R5, R6, R7\ni + 2:      cmp R1, R9, R10\ni + 3:      beq R1, Offset\nIf the target of the branch instruction is i, then the decimal value of the Offset is ______.",
    options: [],
    answers: [],
    range: [-16, -16],
    explanation:
      "When beq executes, the PC already points to the next instruction, number i + 4. The target i is 4 instructions back, and each instruction is 4 bytes, so Offset = −4 × 4 = −16.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2015-1-three-address-fields",
    chapter: "computer-organization/instructions-and-addressing",
    type: "mcq",
    question:
      "For computers based on three-address instruction formats, each address field can be used to specify which of the following:\n(S1) A memory operand\n(S2) A processor register\n(S3) An implied accumulator register",
    options: ["Either S1 or S2", "Either S2 or S3", "Only S2 and S3", "All of S1, S2 and S3"],
    answers: [0],
    explanation:
      "An address field names its operand explicitly, either a memory location or a register. An implied accumulator is used by one-address formats precisely because it needs no field, so a three-address field never specifies it.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2008-auto-increment",
    chapter: "computer-organization/instructions-and-addressing",
    type: "mcq",
    question:
      "Which of the following is/are true of the auto-increment addressing mode?\nI. It is useful in creating self-relocating code.\nII. If it is included in an Instruction Set Architecture, then an additional ALU is required for effective address calculation.\nIII. The amount of increment depends on the size of the data item accessed.",
    options: ["I only", "II only", "III only", "II and III only"],
    answers: [2],
    explanation:
      "Auto-increment steps a register by the size of the item just accessed (1 for a byte, 4 for a word), so III holds. Self-relocating code comes from PC-relative addressing, not auto-increment, and the increment can be done by the existing ALU or a simple adder, so I and II are false.",
    paper: "GATE CSE 2008",
    year: 2008,
    marks: 1,
  },

  // ---- Computer Organization: pipelining ----
  {
    id: "gate-2014-1-speedup-with-stalls",
    chapter: "computer-organization/pipelining",
    type: "nat",
    question:
      "Consider a 6-stage instruction pipeline, where all stages are perfectly balanced. Assume that there is no cycle-time overhead of pipelining. When an application is executing on this 6-stage pipeline, the speedup achieved with respect to non-pipelined execution if 25% of the instructions incur 2 pipeline stall cycles is ______.",
    options: [],
    answers: [],
    range: [4, 4],
    explanation:
      "Without a pipeline each instruction takes 6 stage times. With it, the average CPI is 1 + 0.25 × 2 = 1.5 stage times. Speedup = 6 / 1.5 = 4.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2014-3-split-stages",
    chapter: "computer-organization/pipelining",
    type: "nat",
    question:
      "An instruction pipeline has five stages, namely, instruction fetch (IF), instruction decode and register fetch (ID/RF), instruction execution (EX), memory access (MEM), and register writeback (WB) with stage latencies 1 ns, 2.2 ns, 2 ns, 1 ns, and 0.75 ns, respectively (ns stands for nanoseconds). To gain in terms of frequency, the designers have decided to split the ID/RF stage into three stages (ID, RF1, RF2) each having a latency of 2.2/3 ns. Also, the EX stage is split into two stages (EX1, EX2) each having latency 1 ns. The new design has a total of eight pipeline stages. A program has 20% branch instructions which execute in the EX stage and produce the next instruction pointer at the end of the EX stage in the old design and at the end of the EX2 stage in the new design. The IF stage stalls after fetching a branch instruction until the next instruction pointer is computed. All instructions other than the branch instruction have an average CPI of one in both the designs. The execution times of this program on the old and the new design are P and Q nanoseconds, respectively. The value of P/Q is ______.",
    options: [],
    answers: [],
    range: [1.5, 1.6],
    explanation:
      "Old design: the cycle is the slowest stage, 2.2 ns. EX is stage 3, so a branch stalls fetch for 2 cycles: CPI = 1 + 0.2 × 2 = 1.4, time per instruction 3.08 ns. New design: cycle 1 ns, and EX2 is stage 6, so a branch costs 5 stall cycles: CPI = 1 + 0.2 × 5 = 2, time 2 ns. P/Q = 3.08 / 2 = 1.54.",
    paper: "GATE CSE 2014 Set 3",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2016-1-throughput-increase",
    chapter: "computer-organization/pipelining",
    type: "nat",
    question:
      "The stage delays in a 4-stage pipeline are 800, 500, 400 and 300 picoseconds. The first stage (with delay 800 picoseconds) is replaced with a functionally equivalent design involving two stages with respective delays 600 and 350 picoseconds. The throughput increase of the pipeline is ______ percent.",
    options: [],
    answers: [],
    range: [33, 34],
    explanation:
      "Throughput is one instruction per cycle, and the cycle is the slowest stage. Before: 800 ps. After: the stages are 600, 350, 500, 400, 300, so 600 ps. Throughput rises by 800/600 − 1 = 33.3%.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 2,
  },
  {
    id: "gate-2015-pipeline-clock-speedup",
    chapter: "computer-organization/pipelining",
    type: "nat",
    question:
      "Consider a non-pipelined processor with a clock rate of 2.5 gigahertz and average cycles per instruction of four. The same processor is upgraded to a pipelined processor with five stages; but due to the internal pipeline delay, the clock speed is reduced to 2 gigahertz. Assume that there are no stalls in the pipeline. The speed up achieved in this pipelined processor is ______.",
    options: [],
    answers: [],
    range: [3.2, 3.2],
    explanation:
      "Before: 4 cycles × 0.4 ns = 1.6 ns per instruction. After: with no stalls the pipeline finishes one instruction per cycle, 0.5 ns. Speedup = 1.6 / 0.5 = 3.2.",
    paper: "GATE CSE 2015",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2017-1-ep-vs-np",
    chapter: "computer-organization/pipelining",
    type: "nat",
    question:
      "Instruction execution in a processor is divided into 5 stages, Instruction Fetch (IF), Instruction Decode (ID), Operand Fetch (OF), Execute (EX), and Write Back (WB). These stages take 5, 4, 20, 10, and 3 nanoseconds (ns) respectively. A pipelined implementation of the processor requires buffering between each pair of consecutive stages with a delay of 2 ns. Two pipelined implementations of the processor are contemplated:\n(i) a naive pipeline implementation (NP) with 5 stages and\n(ii) an efficient pipeline (EP) where the OF stage is divided into stages OF1 and OF2 with execution times of 12 ns and 8 ns respectively.\nThe speedup (correct to two decimal places) achieved by EP over NP in executing 20 independent instructions with no hazards is ______.",
    options: [],
    answers: [],
    range: [1.49, 1.52],
    explanation:
      "NP: cycle = 20 + 2 = 22 ns, and k stages run n instructions in (k + n − 1) cycles: (5 + 19) × 22 = 528 ns. EP: the slowest stage is now 12 ns, cycle 14 ns, with 6 stages: (6 + 19) × 14 = 350 ns. Speedup = 528 / 350 ≈ 1.51.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 2,
  },

  // ---- Computer Organization: cache memory ----
  {
    id: "gate-2014-1-lru-miss-ratio",
    chapter: "computer-organization/cache-memory",
    type: "mcq",
    question:
      "An access sequence of cache block addresses is of length N and contains n unique block addresses. The number of unique block addresses between two consecutive accesses to the same block address is bounded above by k. What is the miss ratio if the access sequence is passed through a cache of associativity A ≥ k exercising least-recently-used replacement policy?",
    options: ["n/N", "1/N", "1/A", "k/n"],
    answers: [0],
    explanation:
      "Between two uses of a block, at most k other blocks are touched, and the cache holds A ≥ k blocks per set under LRU, so a block is never evicted before its next use. Only the first access to each of the n distinct blocks misses: n misses out of N accesses.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2015-3-direct-mapped-tag",
    chapter: "computer-organization/cache-memory",
    type: "mcq",
    question:
      "Consider a machine with a byte addressable main memory of 2²⁰ bytes, block size of 16 bytes and a direct mapped cache having 2¹² cache lines. Let the addresses of two consecutive bytes in main memory be (E201F)₁₆ and (E2020)₁₆. What are the tag and cache line address (in hex) for main memory address (E201F)₁₆?",
    options: ["E, 201", "F, 201", "E, E20", "2, 01F"],
    answers: [0],
    explanation:
      "The 20-bit address splits into a 4-bit offset (16-byte blocks), a 12-bit line number (2¹² lines) and a 4-bit tag. Reading E201F hex digit by digit: tag E, line 201, offset F.",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-2-set-assoc-tag",
    chapter: "computer-organization/cache-memory",
    type: "nat",
    question:
      "A 4-way set-associative cache memory unit with a capacity of 16 KB is built using a block size of 8 words. The word length is 32 bits. The size of the physical address space is 4 GB. The number of bits for the TAG field is ______.",
    options: [],
    answers: [],
    range: [20, 20],
    explanation:
      "A block is 8 × 4 = 32 bytes: 5 offset bits. The cache has 16 KB / 32 B = 512 blocks in 512 / 4 = 128 sets: 7 index bits. A 4 GB space needs 32-bit addresses, so the tag is 32 − 7 − 5 = 20 bits.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2014-read-write-amat",
    chapter: "computer-organization/cache-memory",
    type: "nat",
    question:
      "The memory access time is 1 nanosecond for a read operation with a hit in cache, 5 nanoseconds for a read operation with a miss in cache, 2 nanoseconds for a write operation with a hit in cache and 10 nanoseconds for a write operation with a miss in cache. Execution of a sequence of instructions involves 100 instruction fetch operations, 60 memory operand read operations and 40 memory operand write operations. The cache hit-ratio is 0.9. The average memory access time (in nanoseconds) in executing the sequence of instructions is ______.",
    options: [],
    answers: [],
    range: [1.68, 1.68],
    explanation:
      "Instruction fetches are reads, so there are 160 reads and 40 writes. A read averages 0.9 × 1 + 0.1 × 5 = 1.4 ns and a write 0.9 × 2 + 0.1 × 10 = 2.8 ns. Average = (160 × 1.4 + 40 × 2.8) / 200 = (224 + 112) / 200 = 1.68 ns.",
    paper: "GATE CSE 2014",
    year: 2014,
    marks: 2,
  },
  {
    id: "gate-2015-2-average-read-time",
    chapter: "computer-organization/cache-memory",
    type: "nat",
    question:
      "Assume that for a certain processor, a read request takes 50 nanoseconds on a cache miss and 5 nanoseconds on a cache hit. Suppose while running a program, it was observed that 80% of the processor's read requests result in a cache hit. The average read access time in nanoseconds is ______.",
    options: [],
    answers: [],
    range: [14, 14],
    explanation: "0.8 × 5 + 0.2 × 50 = 4 + 10 = 14 ns.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2017-1-l2-miss-rate",
    chapter: "computer-organization/cache-memory",
    type: "nat",
    question:
      "Consider a two-level cache hierarchy with L1 and L2 caches. An application incurs 1.4 memory accesses per instruction on average. For this application, the miss rate of L1 cache is 0.1; the L2 cache experiences, on average, 7 misses per 1000 instructions. The miss rate of L2 expressed correct to two decimal places is ______.",
    options: [],
    answers: [],
    range: [0.05, 0.05],
    explanation:
      "1000 instructions make 1400 memory accesses. L1 misses 10% of them, so 140 requests reach L2. L2 misses 7 of those 140: a miss rate of 0.05.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2017-2-two-level-miss-rates",
    chapter: "computer-organization/cache-memory",
    type: "mcq",
    question:
      "In a two-level cache system, the access times of L1 and L2 caches are 1 and 8 clock cycles, respectively. The miss penalty from the L2 cache to main memory is 18 clock cycles. The miss rate of L1 cache is twice that of L2. The average memory access time (AMAT) of this cache system is 2 cycles. The miss rates of L1 and L2 respectively are:",
    options: ["0.111 and 0.056", "0.056 and 0.111", "0.0892 and 0.1784", "0.1784 and 0.0892"],
    answers: [0],
    explanation:
      "AMAT = 1 + m1(8 + m2 × 18) = 2 with m1 = 2m2. So 2m2(8 + 18m2) = 1, that is 36m2² + 16m2 − 1 = 0. The positive root is m2 = (−16 + 20) / 72 ≈ 0.056, and m1 = 2m2 ≈ 0.111.",
    paper: "GATE CSE 2017 Set 2",
    year: 2017,
    marks: 2,
  },

  // ---- Computer Organization: I/O, interrupts and DMA ----
  {
    id: "gate-2016-1-dma-bus-grants",
    chapter: "computer-organization/io-and-dma",
    type: "nat",
    question:
      "The size of the data count register of a DMA controller is 16 bits. The processor needs to transfer a file of 29,154 kilobytes from disk to main memory. The memory is byte addressable. The minimum number of times the DMA controller needs to get the control of the system bus from the processor to transfer the file from the disk to main memory is ______.",
    options: [],
    answers: [],
    range: [456, 456],
    explanation:
      "A 16-bit count register lets one DMA transfer move at most 2¹⁶ bytes = 64 KB. The file is 29,154 KB, so it needs ⌈29154 / 64⌉ = ⌈455.5⌉ = 456 transfers, each needing the bus once.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 1,
  },
  {
    id: "gate-2005-interrupt-gain",
    chapter: "computer-organization/io-and-dma",
    type: "mcq",
    question:
      "A device with data transfer rate 10 KB/sec is connected to a CPU. Data is transferred byte-wise. Let the interrupt overhead be 4 µsec. The byte transfer time between the device interface register and CPU or memory is negligible. What is the minimum performance gain of operating the device under interrupt mode over operating it under program controlled mode?",
    options: ["15", "25", "35", "45"],
    answers: [1],
    explanation:
      "At 10 KB/s a byte arrives every 1/10,000 s = 100 µs. Under program control the CPU busy-waits all 100 µs for each byte; under interrupts it spends only the 4 µs overhead. Gain = 100 / 4 = 25.",
    paper: "GATE CSE 2005",
    year: 2005,
    marks: 2,
  },
  {
    id: "gate-2009-interrupt-check",
    chapter: "computer-organization/io-and-dma",
    type: "mcq",
    question: "A CPU generally handles an interrupt by executing an interrupt service routine",
    options: [
      "As soon as an interrupt is raised.",
      "By checking the interrupt register at the end of fetch cycle.",
      "By checking the interrupt register after finishing the execution of the current instruction.",
      "By checking the interrupt register at fixed time intervals.",
    ],
    answers: [2],
    explanation:
      "Stopping an instruction halfway would leave the machine in an inconsistent state, so the CPU finishes the current instruction, then checks for pending interrupts before fetching the next one.",
    paper: "GATE CSE 2009",
    year: 2009,
    marks: 1,
  },
];
