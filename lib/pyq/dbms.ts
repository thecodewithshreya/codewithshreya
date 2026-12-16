import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: dbms.
// The questions are from the official GATE papers; the solutions are our own.

export const dbmsQuestions: PyqQuestion[] = [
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
];
