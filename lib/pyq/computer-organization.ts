import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: computer-organization.
// The questions are from the official GATE papers; the solutions are our own.

export const computerOrganizationQuestions: PyqQuestion[] = [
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
