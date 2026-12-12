import type { VocabEntry } from "@/lib/english/types";

// Builds Mermaid diagrams (https://mermaid.js.org) from stored vocabulary.
// Pure: diagrams only show data that is in the entry, so nothing is invented.

export type Diagram = { title: string; code: string };

// Text inside ["..."] labels: Mermaid entity codes for characters that would
// end the label or be read as markup.
export function label(text: string) {
  return text
    .replace(/\s+/g, " ")
    .trim()
    .replace(/#/g, "#35;")
    .replace(/"/g, "#quot;")
    .replace(/</g, "#lt;")
    .replace(/>/g, "#gt;");
}

// Mindmap node text has no quoting, so brackets and quotes are dropped.
function mindmapText(text: string) {
  return text.replace(/[()[\]{}"<>#`]/g, " ").replace(/\s+/g, " ").trim();
}

const classes = [
  "classDef main fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold",
  "classDef same fill:#dbeafe,stroke:#60a5fa,color:#1e3a8a",
  "classDef opposite fill:#ede9fe,stroke:#a78bfa,color:#4c1d95",
  "classDef note fill:#f8fafc,stroke:#94a3b8,color:#1f2937",
  "classDef wrong fill:#fff1f2,stroke:#fb7185,color:#9f1239",
];

const withHindi = (entry: VocabEntry) => (entry.hindi ? `${entry.headword} - ${entry.hindi}` : entry.headword);

export class DiagramGeneratorService {
  // Central word joined to its similar-meaning words.
  static synonyms(entry: VocabEntry): Diagram | null {
    if (entry.synonyms.length === 0) return null;
    const lines = ["flowchart TD", `  A["${label(withHindi(entry))}"]:::main`];
    entry.synonyms.forEach((word, index) => lines.push(`  A --> S${index}["${label(word)}"]:::same`));
    entry.antonyms.slice(0, 2).forEach((word, index) => lines.push(`  A -.-> X${index}["${label(`Antonym: ${word}`)}"]:::opposite`));
    return { title: `Synonyms of ${entry.headword}`, code: [...lines, ...classes.map((line) => `  ${line}`)].join("\n") };
  }

  // Similar words on the left, opposite words on the right.
  static antonyms(entry: VocabEntry): Diagram | null {
    if (entry.antonyms.length === 0) return null;
    const lines = [
      "flowchart LR",
      `  subgraph SAME["Similar meaning"]`,
      "    direction TB",
      ...entry.synonyms.slice(0, 4).map((word, index) => `    S${index}["${label(word)}"]:::same`),
      "  end",
      `  A["${label(withHindi(entry))}"]:::main`,
      `  subgraph OPP["Opposite meaning"]`,
      "    direction TB",
      ...entry.antonyms.map((word, index) => `    O${index}["${label(word)}"]:::opposite`),
      "  end",
      ...(entry.synonyms.length ? ["  SAME --- A"] : []),
      "  A <-->|opposite| OPP",
    ];
    return { title: `Antonyms of ${entry.headword}`, code: [...lines, ...classes.map((line) => `  ${line}`)].join("\n") };
  }

  // Idiom → literal meaning → actual meaning → example.
  static idiom(entry: VocabEntry): Diagram {
    const lines = ["flowchart TD", `  A["${label(entry.headword)}"]:::main`];
    if (entry.literal) lines.push(`  A --> L["${label(`Literal: ${entry.literal}`)}"]:::note`);
    lines.push(`  A --> M["${label(`Actual: ${entry.hindi} / ${entry.definition}`)}"]:::same`);
    if (entry.example) lines.push(`  M --> E["${label(`Example: ${entry.example}`)}"]:::note`);
    if (entry.exampleHindi) lines.push(`  E --> H["${label(entry.exampleHindi)}"]:::note`);
    return { title: `How to read "${entry.headword}"`, code: [...lines, ...classes.map((line) => `  ${line}`)].join("\n") };
  }

  // Description → correct word → example.
  static oneWord(entry: VocabEntry): Diagram {
    const lines = [
      "flowchart TD",
      `  D["${label(entry.definition)}"]:::note`,
      `  D -->|one word| W["${label(withHindi(entry))}"]:::main`,
    ];
    if (entry.example) lines.push(`  W --> E["${label(`Example: ${entry.example}`)}"]:::note`);
    return { title: `One word for: ${entry.definition}`, code: [...lines, ...classes.map((line) => `  ${line}`)].join("\n") };
  }

  // The correct spelling beside the common mistakes.
  static spelling(entry: VocabEntry): Diagram {
    const lines = [
      "flowchart LR",
      `  C["${label(`Correct: ${entry.headword}`)}"]:::main`,
      ...entry.variants.map((word, index) => `  W${index}["${label(`Wrong: ${word}`)}"]:::wrong --x C`),
      `  C --> M["${label(`${entry.hindi} - ${entry.definition}`)}"]:::note`,
    ];
    return { title: `Spelling of ${entry.headword}`, code: [...lines, ...classes.map((line) => `  ${line}`)].join("\n") };
  }

  static forEntry(entry: VocabEntry): Diagram | null {
    switch (entry.kind) {
      case "word":
        return DiagramGeneratorService.synonyms(entry) ?? DiagramGeneratorService.antonyms(entry);
      case "idiom":
        return DiagramGeneratorService.idiom(entry);
      case "one_word":
        return DiagramGeneratorService.oneWord(entry);
      case "spelling":
        return DiagramGeneratorService.spelling(entry);
    }
  }

  // Groups words whose meanings overlap (they share a synonym, or one is a
  // synonym of the other), using union-find.
  static groupBySimilarMeaning(entries: VocabEntry[]) {
    const words = entries.filter((entry) => entry.kind === "word");
    const parent = words.map((_, index) => index);
    const find = (index: number): number => (parent[index] === index ? index : (parent[index] = find(parent[index])));
    const owner = new Map<string, number>();

    words.forEach((entry, index) => {
      for (const term of [entry.headword, ...entry.synonyms].map((item) => item.toLowerCase())) {
        const other = owner.get(term);
        if (other === undefined) owner.set(term, index);
        else parent[find(index)] = find(other);
      }
    });

    const groups = new Map<number, VocabEntry[]>();
    words.forEach((entry, index) => groups.set(find(index), [...(groups.get(find(index)) ?? []), entry]));

    return [...groups.values()]
      .filter((group) => group.length >= 2)
      .map((group) => {
        // Name the group after the synonym most of its words share.
        const counts = new Map<string, number>();
        for (const entry of group) for (const word of entry.synonyms) counts.set(word, (counts.get(word) ?? 0) + 1);
        const shared = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
        return { theme: shared && shared[1] > 1 ? shared[0] : group[0].synonyms[0] ?? group[0].headword, entries: group };
      })
      .sort((a, b) => b.entries.length - a.entries.length || a.theme.localeCompare(b.theme));
  }

  // Mind map of the groups above.
  static groupsMindmap(entries: VocabEntry[], maxGroups = 8): Diagram | null {
    const groups = DiagramGeneratorService.groupBySimilarMeaning(entries).slice(0, maxGroups);
    if (groups.length === 0) return null;
    const lines = ["mindmap", "  root((Word groups))"];
    for (const group of groups) {
      lines.push(`    ${mindmapText(`Meaning: ${group.theme}`)}`);
      for (const entry of group.entries.slice(0, 6)) lines.push(`      ${mindmapText(withHindi(entry))}`);
    }
    return { title: "Words grouped by similar meaning", code: lines.join("\n") };
  }

  // Overview used on topic pages: a centre node with a few entries around it.
  static topicOverview(title: string, entries: VocabEntry[], max = 6): Diagram | null {
    const shown = entries.slice(0, max);
    if (shown.length === 0) return null;
    const lines = ["flowchart TD", `  T["${label(title)}"]:::main`];
    shown.forEach((entry, index) => {
      const right =
        entry.kind === "one_word"
          ? `${entry.definition} = ${entry.headword}`
          : entry.kind === "spelling"
            ? `${entry.headword} (not ${entry.variants[0] ?? ""})`
            : withHindi(entry);
      lines.push(`  T --> N${index}["${label(right)}"]:::same`);
    });
    return { title, code: [...lines, ...classes.map((line) => `  ${line}`)].join("\n") };
  }
}
