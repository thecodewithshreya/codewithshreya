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
];
