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

  // ---- Data Structures: stacks and queues ----
  {
    id: "gate-2004-circular-list-queue",
    chapter: "data-structures/stacks-and-queues",
    type: "mcq",
    question:
      "A circularly linked list is used to represent a Queue. A single variable p is used to access the Queue. To which node should p point such that both the operations enQueue and deQueue can be performed in constant time?",
    options: ["rear node", "front node", "not possible with a single pointer", "node next to front"],
    answers: [0],
    explanation:
      "If p points to the rear, the front is simply p->next. enQueue links the new node after p and moves p to it; deQueue removes p->next. Both are O(1). Pointing at the front would need a full walk round the list to reach the rear.",
    paper: "GATE CSE 2004",
    year: 2004,
    marks: 1,
  },
  {
    id: "gate-2006-queue-two-stacks",
    chapter: "data-structures/stacks-and-queues",
    type: "mcq",
    question:
      "An implementation of a queue Q, using two stacks S1 and S2, is given below:\nvoid insert(Q, x) {\n    push(S1, x);\n}\nvoid delete(Q) {\n    if (stack-empty(S2)) then\n        if (stack-empty(S1)) then {\n            print(\"Q is empty\");\n            return;\n        }\n        else while (!(stack-empty(S1))) {\n            x = pop(S1);\n            push(S2, x);\n        }\n    x = pop(S2);\n}\nLet n insert and m (≤ n) delete operations be performed in an arbitrary order on an empty queue Q. Let x and y be the number of push and pop operations performed respectively in the process. Which one of the following is true for all m and n?",
    options: [
      "n + m ≤ x < 2n and 2m ≤ y ≤ n + m",
      "n + m ≤ x < 2n and 2m ≤ y ≤ 2n",
      "2m ≤ x < 2n and 2m ≤ y ≤ n + m",
      "2m ≤ x < 2n and 2m ≤ y ≤ 2n",
    ],
    answers: [0],
    explanation:
      "Every insert is one push onto S1, giving n pushes. Each of the m deleted elements must also have been moved to S2 (one more push), and at most all n can be moved, so x lies between n + m and 2n. Each deleted element is popped from S1 and then from S2, giving at least 2m pops; elements moved but never deleted add at most n − m more, so y ≤ n + m.",
    paper: "GATE CSE 2006",
    year: 2006,
    marks: 2,
  },
  {
    id: "gate-2016-1-stack-queue-loop",
    chapter: "data-structures/stacks-and-queues",
    type: "nat",
    question:
      "Let Q denote a queue containing sixteen numbers and S be an empty stack. Head(Q) returns the element at the head of the queue Q without removing it from Q. Similarly Top(S) returns the element at the top of S without removing it from S. Consider the algorithm given below.\nwhile Q is not Empty do\n    if S is Empty OR Top(S) ≤ Head(Q) then\n        x := Dequeue(Q);\n        Push(S, x);\n    else\n        x := Pop(S);\n        Enqueue(Q, x);\n    end\nend\nThe maximum possible number of iterations of the while loop in the algorithm is ______.",
    options: [],
    answers: [],
    range: [256, 256],
    explanation:
      "The loop is a sort: the stack ends up in increasing order from bottom to top. The worst case is a queue in decreasing order. Moving the k-th element into place costs pops and re-enqueues of everything already on the stack; adding it up gives n² iterations for n elements, so 16² = 256.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 2,
  },
  {
    id: "gate-2023-stack-queue-trace",
    chapter: "data-structures/stacks-and-queues",
    type: "nat",
    question:
      "Consider a sequence a of elements a₀ = 1, a₁ = 5, a₂ = 7, a₃ = 8, a₄ = 9, and a₅ = 2. The following operations are performed on a stack S and a queue Q, both of which are initially empty.\nI: push the elements of a from a₀ to a₅ in that order into S.\nII: enqueue the elements of a from a₀ to a₅ in that order into Q.\nIII: pop an element from S.\nIV: dequeue an element from Q.\nV: pop an element from S.\nVI: dequeue an element from Q.\nVII: dequeue an element from Q and push the same element into S.\nVIII: Repeat operation VII three times.\nIX: pop an element from S.\nX: pop an element from S.\nThe top element of S after executing the above operations is ______.",
    options: [],
    answers: [],
    range: [8, 8],
    explanation:
      "After I and II, S is 1 5 7 8 9 2 (top on the right) and Q is 1 5 7 8 9 2. III pops 2, IV removes 1, V pops 9, VI removes 5, leaving S = 1 5 7 8 and Q = 7 8 9 2. VII and VIII move 7, 8, 9, 2 onto S: 1 5 7 8 7 8 9 2. IX and X pop 2 and 9, so the top is 8.",
    paper: "GATE CSE 2023",
    year: 2023,
    marks: 2,
  },

  // ---- Data Structures: linked lists ----
  {
    id: "gate-2018-list-queue-head-tail",
    chapter: "data-structures/linked-lists",
    type: "mcq",
    question:
      "A queue is implemented using a non-circular singly linked list. The queue has a head pointer and a tail pointer, as shown in the figure. Let n denote the number of nodes in the queue. Let enqueue be implemented by inserting a new node at the head, and dequeue be implemented by deletion of a node from the tail.\nhead → [ ] → [ ] → … → [ ] ← tail\nWhich one of the following is the time complexity of the most time-efficient implementation of enqueue and dequeue, respectively, for this data structure?",
    options: ["Θ(1), Θ(1)", "Θ(1), Θ(n)", "Θ(n), Θ(1)", "Θ(n), Θ(n)"],
    answers: [1],
    explanation:
      "Inserting before the head is O(1). Deleting the tail needs the node before it, so that its next pointer can be set to null, and a singly linked list can only reach that node by walking from the head: Θ(n).",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 1,
  },
  {
    id: "gate-2020-sorted-list-insert",
    chapter: "data-structures/linked-lists",
    type: "mcq",
    question:
      "What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?",
    options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(1)"],
    answers: [2],
    explanation:
      "A linked list has no random access, so each insertion walks the list to find its place. The i-th insertion can take i steps (for example, inputs in increasing order), and 1 + 2 + … + n = Θ(n²).",
    paper: "GATE CSE 2020",
    year: 2020,
    marks: 1,
  },
  {
    id: "gate-2005-score-frequencies",
    chapter: "data-structures/linked-lists",
    type: "mcq",
    question:
      "A program P reads in 500 integers in the range [0..100] representing the scores of 500 students. It then prints the frequency of each score above 50. What would be the best way for P to store the frequencies?",
    options: [
      "An array of 50 numbers",
      "An array of 100 numbers",
      "An array of 500 numbers",
      "A dynamically allocated array of 550 numbers",
    ],
    answers: [0],
    explanation:
      "Only the scores 51 to 100 are printed, which is 50 distinct values. One counter per value, indexed by score − 51, is enough; the 500 scores themselves need not be kept.",
    paper: "GATE CSE 2005",
    year: 2005,
    marks: 1,
  },

  // ---- Data Structures: binary trees ----
  {
    id: "gate-2007-max-nodes-height",
    chapter: "data-structures/trees",
    type: "mcq",
    question:
      "The height of a binary tree is the maximum number of edges in any root to leaf path. The maximum number of nodes in a binary tree of height h is:",
    options: ["2ʰ − 1", "2ʰ⁻¹ − 1", "2ʰ⁺¹ − 1", "2ʰ⁺¹"],
    answers: [2],
    explanation:
      "Height h means levels 0 to h. Level i holds at most 2ⁱ nodes, so the total is 1 + 2 + … + 2ʰ = 2ʰ⁺¹ − 1.",
    paper: "GATE CSE 2007",
    year: 2007,
    marks: 1,
  },
  {
    id: "gate-2015-2-leaves-two-children",
    chapter: "data-structures/trees",
    type: "nat",
    question: "A binary tree T has 20 leaves. The number of nodes in T having two children is ______.",
    options: [],
    answers: [],
    range: [19, 19],
    explanation:
      "In any binary tree, the number of leaves is one more than the number of nodes with two children (nodes with one child do not change the count). So there are 20 − 1 = 19 such nodes.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2014-1-subtrees-four-nodes",
    chapter: "data-structures/trees",
    type: "nat",
    question:
      "Consider a rooted n node binary tree represented using pointers. The best upper bound on the time required to determine the number of subtrees having exactly 4 nodes is O(nᵃ logᵇ n). Then the value of a + 10b is ______.",
    options: [],
    answers: [],
    range: [1, 1],
    explanation:
      "One postorder traversal computes each node's subtree size as 1 + size(left) + size(right) and counts the nodes whose size is 4. That is O(n), so a = 1 and b = 0, giving a + 10b = 1.",
    paper: "GATE CSE 2014 Set 1",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2018-tree-height-traversals",
    chapter: "data-structures/trees",
    type: "nat",
    question:
      "The postorder traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1. The inorder traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. The height of a tree is the length of the longest path from the root to any leaf. The height of the binary tree above is ______.",
    options: [],
    answers: [],
    range: [4, 4],
    explanation:
      "The last postorder element, 1, is the root; inorder puts 3 on its right and the rest on its left. That left part has root 2, with 5 on its right and 8 6 9 4 7 on its left, whose root is 4, with 7 on its right and 8 6 9 on its left, rooted at 6. The longest path is 1 → 2 → 4 → 6 → 8: 4 edges.",
    paper: "GATE CSE 2018",
    year: 2018,
    marks: 1,
  },
  {
    id: "gate-2019-leaf-distance",
    chapter: "data-structures/trees",
    type: "nat",
    question:
      "Let T be a full binary tree with 8 leaves. (A full binary tree has every level full.) Suppose two leaves a and b of T are chosen uniformly and independently at random. The expected value of the distance between a and b in T (i.e., the number of edges in the unique path between a and b) is (rounded off to 2 decimal places) ______.",
    options: [],
    answers: [],
    range: [4.24, 4.26],
    explanation:
      "Fix a. Then b is a itself with probability 1/8 (distance 0), its sibling with 1/8 (distance 2), one of the 2 leaves under the same grandparent with 2/8 (distance 4), and one of the 4 leaves in the other half with 4/8 (distance 6). The expectation is (0 + 2 + 8 + 24)/8 = 4.25.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 2,
  },
  {
    id: "gate-2021-1-bfs-dfs-difference",
    chapter: "data-structures/trees",
    type: "nat",
    question:
      "Consider a complete binary tree with 7 nodes. Let A denote the set of first 3 elements obtained by performing Breadth-First Search (BFS) starting from the root. Let B denote the set of first 3 elements obtained by performing Depth-First Search (DFS) starting from the root.\nThe value of |A − B| is ______.",
    options: [],
    answers: [],
    range: [1, 1],
    explanation:
      "BFS visits the root and its two children. DFS visits the root, one child, and then that child's child. They share the root and one child, so A − B holds only the other child: |A − B| = 1.",
    paper: "GATE CSE 2021 Set 1",
    year: 2021,
    marks: 1,
  },

  // ---- Data Structures: binary search trees ----
  {
    id: "gate-2013-bst-preorder-postorder",
    chapter: "data-structures/binary-search-trees",
    type: "mcq",
    question:
      "The preorder traversal sequence of a binary search tree is 30, 20, 10, 15, 25, 23, 39, 35, 42. Which one of the following is the postorder traversal sequence of the same tree?",
    options: [
      "10, 20, 15, 23, 25, 35, 42, 39, 30",
      "15, 10, 25, 23, 20, 42, 35, 39, 30",
      "15, 20, 10, 23, 25, 42, 35, 39, 30",
      "15, 10, 23, 25, 20, 35, 42, 39, 30",
    ],
    answers: [3],
    explanation:
      "30 is the root; 20 10 15 25 23 is its left subtree and 39 35 42 its right. In the left subtree, 20 has 10 (with right child 15) on the left and 25 (with left child 23) on the right, giving postorder 15 10 23 25 20. The right subtree gives 35 42 39. Then the root: 15, 10, 23, 25, 20, 35, 42, 39, 30.",
    paper: "GATE CSE 2013",
    year: 2013,
    marks: 2,
  },
  {
    id: "gate-2015-1-bst-worst-case",
    chapter: "data-structures/binary-search-trees",
    type: "mcq",
    question:
      "What are the worst-case complexities of insertion and deletion of a key in a binary search tree?",
    options: [
      "Θ(log n) for both insertion and deletion",
      "Θ(n) for both insertion and deletion",
      "Θ(n) for insertion and Θ(log n) for deletion",
      "Θ(log n) for insertion and Θ(n) for deletion",
    ],
    answers: [1],
    explanation:
      "A plain binary search tree is not balanced. Inserting keys in sorted order makes it a chain of height n − 1, and then both inserting and deleting at the bottom walk the whole chain: Θ(n).",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2017-1-bst-15-heights",
    chapter: "data-structures/binary-search-trees",
    type: "mcq",
    question:
      "Let T be a binary search tree with 15 nodes. The minimum and maximum possible heights of T are:\nNote: The height of a tree with a single node is 0.",
    options: ["4 and 15 respectively", "3 and 14 respectively", "4 and 14 respectively", "3 and 15 respectively"],
    answers: [1],
    explanation:
      "15 = 2⁴ − 1 nodes fill levels 0 to 3 exactly, so the shortest tree has height 3. The tallest is a chain of 15 nodes, which has 14 edges.",
    paper: "GATE CSE 2017 Set 1",
    year: 2017,
    marks: 1,
  },
  {
    id: "gate-2020-bst-postorder",
    chapter: "data-structures/binary-search-trees",
    type: "mcq",
    question:
      "The preorder traversal of a binary search tree is 15, 10, 12, 11, 20, 18, 16, 19. Which one of the following is the postorder traversal of the tree?",
    options: [
      "10, 11, 12, 15, 16, 18, 19, 20",
      "11, 12, 10, 16, 19, 18, 20, 15",
      "20, 19, 18, 16, 15, 12, 11, 10",
      "19, 16, 18, 20, 11, 12, 10, 15",
    ],
    answers: [1],
    explanation:
      "15 is the root. Its left subtree 10 12 11 is 10 with right child 12, which has left child 11: postorder 11 12 10. Its right subtree 20 18 16 19 is 20 with left child 18, whose children are 16 and 19: postorder 16 19 18 20. Then 15.",
    paper: "GATE CSE 2020",
    year: 2020,
    marks: 1,
  },

  // ---- Data Structures: heaps ----
  {
    id: "gate-2015-1-max-heap-insert-35",
    chapter: "data-structures/heaps",
    type: "mcq",
    question:
      "Consider a max heap, represented by the array: 40, 30, 20, 10, 15, 16, 17, 8, 4.\nNow consider that a value 35 is inserted into this heap. After insertion, the new heap is",
    options: [
      "40, 30, 20, 10, 15, 16, 17, 8, 4, 35",
      "40, 35, 20, 10, 30, 16, 17, 8, 4, 15",
      "40, 30, 20, 10, 35, 16, 17, 8, 4, 15",
      "40, 35, 20, 10, 15, 16, 17, 8, 4, 30",
    ],
    answers: [1],
    explanation:
      "35 goes to position 10 (counting from 1). Its parent at position 5 is 15, so they swap. The new parent at position 2 is 30, so they swap again. The parent at position 1 is 40, which is larger, so it stops: 40, 35, 20, 10, 30, 16, 17, 8, 4, 15.",
    paper: "GATE CSE 2015 Set 1",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2015-3-heapify-interchanges",
    chapter: "data-structures/heaps",
    type: "mcq",
    question:
      "Consider the following array of elements.\n⟨89, 19, 50, 17, 12, 15, 2, 5, 7, 11, 6, 9, 100⟩\nThe minimum number of interchanges needed to convert it into a max-heap is",
    options: ["4", "5", "2", "3"],
    answers: [3],
    explanation:
      "The array is already a max-heap except for 100 at the last position. Sifting it up swaps it with 15 (position 6), then 50 (position 3), then 89 (the root): 3 interchanges.",
    paper: "GATE CSE 2015 Set 3",
    year: 2015,
    marks: 1,
  },
  {
    id: "gate-2016-1-min-heap-depth-9",
    chapter: "data-structures/heaps",
    type: "nat",
    question:
      "A complete binary min-heap is made by including each integer in [1, 1023] exactly once. The depth of a node in the heap is the length of the path from the root of the heap to that node. Thus, the root is at depth 0. The maximum depth at which integer 9 can appear is ______.",
    options: [],
    answers: [],
    range: [8, 8],
    explanation:
      "Every ancestor of 9 must be smaller than 9, so at most 8 values (1 to 8) can sit above it on its path. Placing 1, 2, …, 8 down one path puts 9 at depth 8, and the heap with 1023 nodes has depth 9, so there is room.",
    paper: "GATE CSE 2016 Set 1",
    year: 2016,
    marks: 2,
  },
  {
    id: "gate-2019-max-heap-statements",
    chapter: "data-structures/heaps",
    type: "mcq",
    question:
      "Consider the following statements:\nI. The smallest element in a max-heap is always at a leaf node.\nII. The second largest element in a max-heap is always a child of the root node.\nIII. A max-heap can be constructed from a binary search tree in Θ(n) time.\nIV. A binary search tree can be constructed from a max-heap in Θ(n) time.\nWhich of the above statements are TRUE?",
    options: ["I, II and III", "I, II and IV", "I, III and IV", "II, III and IV"],
    answers: [0],
    explanation:
      "I: a node with a child is larger than that child, so the minimum has no children. II: only the root can be above the second largest. III: copy the keys out in any order and run bottom-up build-heap, Θ(n). IV is false: a max-heap gives no ordering help, and building a BST from arbitrary keys needs Ω(n log n) comparisons, since an inorder walk would then sort them.",
    paper: "GATE CSE 2019",
    year: 2019,
    marks: 1,
  },
  {
    id: "gate-2021-1-min-heap-find-max",
    chapter: "data-structures/heaps",
    type: "mcq",
    question:
      "Let H be a binary min-heap consisting of n elements implemented as an array. What is the worst case time complexity of an optimal algorithm to find the maximum element in H?",
    options: ["Θ(1)", "Θ(log n)", "Θ(n)", "Θ(n log n)"],
    answers: [2],
    explanation:
      "The maximum of a min-heap is one of the leaves, and about n/2 of the elements are leaves with no order among them. Any of them could be the largest, so all must be checked: Θ(n).",
    paper: "GATE CSE 2021 Set 1",
    year: 2021,
    marks: 1,
  },

  // ---- Data Structures: hashing ----
  {
    id: "gate-2010-linear-probing-order",
    chapter: "data-structures/hashing",
    type: "mcq",
    question:
      "A hash table of length 10 uses open addressing with hash function h(k) = k mod 10, and linear probing. After inserting 6 values into an empty hash table, the table is as shown below.\n0: –\n1: –\n2: 42\n3: 23\n4: 34\n5: 52\n6: 46\n7: 33\n8: –\n9: –\nWhich one of the following choices gives a possible order in which the key values could have been inserted in the table?",
    options: [
      "46, 42, 34, 52, 23, 33",
      "34, 42, 23, 52, 33, 46",
      "46, 34, 42, 23, 52, 33",
      "42, 46, 33, 23, 34, 52",
    ],
    answers: [2],
    explanation:
      "Try the third order: 46 → 6, 34 → 4, 42 → 2 and 23 → 3 all land at home. 52 hashes to 2 and probes 3 and 4 before settling at 5, and 33 hashes to 3 and probes 4, 5 and 6 before settling at 7, matching the table. In each other order a key ends up in the wrong slot (in the first, 52 would take slot 3 before 23 arrives).",
    paper: "GATE CSE 2010",
    year: 2010,
    marks: 2,
  },
  {
    id: "gate-2014-3-first-three-slots-empty",
    chapter: "data-structures/hashing",
    type: "mcq",
    question:
      "Consider a hash table with 100 slots. Collisions are resolved using chaining. Assuming simple uniform hashing, what is the probability that the first 3 slots are unfilled after the first 3 insertions?",
    options: [
      "(97 × 97 × 97)/100³",
      "(99 × 98 × 97)/100³",
      "(97 × 96 × 95)/100³",
      "(97 × 96 × 95)/(3! × 100³)",
    ],
    answers: [0],
    explanation:
      "With chaining, each key hashes independently and uniformly to one of 100 slots. A key avoids the first 3 slots with probability 97/100, so all three keys do with probability (97/100)³.",
    paper: "GATE CSE 2014 Set 3",
    year: 2014,
    marks: 1,
  },
  {
    id: "gate-2015-2-uniform-hash-function",
    chapter: "data-structures/hashing",
    type: "mcq",
    question:
      "Which one of the following hash functions on integers will distribute keys most uniformly over 10 buckets numbered 0 to 9 for i ranging from 0 to 2020?",
    options: ["h(i) = i² mod 10", "h(i) = i³ mod 10", "h(i) = (11 ∗ i²) mod 10", "h(i) = (12 ∗ i) mod 10"],
    answers: [1],
    explanation:
      "Only the last digit of i matters. Cubing maps the last digits 0–9 to 0, 1, 8, 7, 4, 5, 6, 3, 2, 9: all ten buckets, one each. Squares (and 11i², which has the same last digit) only reach 0, 1, 4, 5, 6, 9, and 12i mod 10 only reaches even buckets.",
    paper: "GATE CSE 2015 Set 2",
    year: 2015,
    marks: 1,
  },
];
