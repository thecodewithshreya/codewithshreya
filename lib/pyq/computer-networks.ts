import type { PyqQuestion } from "@/lib/pyq-practice";

// GATE CSE previous year questions: computer-networks.
// The questions are from the official GATE papers; the solutions are our own.

export const computerNetworksQuestions: PyqQuestion[] = [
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
];
