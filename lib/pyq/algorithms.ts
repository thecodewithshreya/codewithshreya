import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: algorithms.
// The questions are from the official GATE papers; the solutions are our own.

export const algorithmsQuestions: PyqQuestion[] = [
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
];
