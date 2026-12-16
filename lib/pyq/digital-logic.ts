import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: digital-logic.
// The questions are from the official GATE papers; the solutions are our own.

export const digitalLogicQuestions: PyqQuestion[] = [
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
];
