import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: theory-of-computation.
// The questions are from the official GATE papers; the solutions are our own.

export const theoryOfComputationQuestions: PyqQuestion[] = [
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
];
