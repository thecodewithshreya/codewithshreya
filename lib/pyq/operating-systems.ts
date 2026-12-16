import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: operating-systems.
// The questions are from the official GATE papers; the solutions are our own.

export const operatingSystemsQuestions: PyqQuestion[] = [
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
];
