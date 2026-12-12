import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookmarkButton } from "@/components/english/bookmark-button";
import { MermaidDiagram } from "@/components/english/mermaid-diagram";
import { PracticePlayer } from "@/components/english/practice-player";
import { WordLookup } from "@/components/english/word-lookup";
import { getEntryById } from "@/lib/english/content";
import { topicsForKind } from "@/lib/english/practice";
import { DiagramGeneratorService } from "@/lib/english/services/diagram-generator";
import { difficultyLabel, kindLabel } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await getEntryById((await params).id);
  if (!entry) return { title: "Word not found" };
  return {
    title: `${entry.headword} meaning in Hindi`,
    description: `${entry.headword} meaning in Hindi: ${entry.hindi}. ${entry.definition}`.slice(0, 160),
    alternates: { canonical: `/english/word/${entry.id}` },
  };
}

const backLink = { word: "/english/vocabulary", idiom: "/english/idioms", one_word: "/english/one-word", spelling: "/english/spelling" } as const;

function Row({ label, children, hindi = false }: { label: string; children: React.ReactNode; hindi?: boolean }) {
  return (
    <div className="grid gap-1 border-b border-line py-3 last:border-0 sm:grid-cols-[12rem_1fr]">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-gray-400">{label}</dt>
      <dd lang={hindi ? "hi" : undefined} className="text-sm leading-6 text-slate-800 dark:text-gray-100">
        {children}
      </dd>
    </div>
  );
}

export default async function WordPage({ params }: Props) {
  const entry = await getEntryById((await params).id);
  if (!entry) notFound();
  const diagrams = [
    DiagramGeneratorService.forEntry(entry),
    entry.kind === "word" && entry.synonyms.length ? DiagramGeneratorService.antonyms(entry) : null,
  ].filter((diagram): diagram is NonNullable<typeof diagram> => Boolean(diagram));
  const none = <span className="text-slate-400 dark:text-gray-500">Not added yet</span>;

  return (
    <div className="space-y-8">
      <Link href={backLink[entry.kind]} className={`text-sm ${ui.link}`}>
        ← {kindLabel[entry.kind]}s
      </Link>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className={ui.eyebrow}>
            {kindLabel[entry.kind]}
            {entry.partOfSpeech && entry.kind !== "idiom" ? ` · ${entry.partOfSpeech}` : ""} · {difficultyLabel[entry.difficulty]}
          </p>
          <h1 className={`mt-2 ${ui.h1}`}>{entry.headword}</h1>
          <p lang="hi" className="mt-2 text-xl font-semibold text-blue-700 dark:text-blue-300">
            {entry.hindi}
          </p>
        </div>
        <BookmarkButton entryId={entry.id} label={entry.headword} />
      </header>

      <section className="card p-5">
        <h2 className={ui.h2}>Explanation in Hindi and English</h2>
        <dl className="mt-3">
          <Row label="English word">{entry.headword}</Row>
          {entry.kind !== "idiom" && (
            <Row label="Hindi pronunciation" hindi>
              {entry.transliteration || none}
            </Row>
          )}
          <Row label="Hindi meaning" hindi>
            {entry.hindi}
          </Row>
          {entry.kind === "idiom" && (
            <Row label="Literal meaning" hindi>
              {entry.literal || none}
            </Row>
          )}
          <Row label={entry.kind === "one_word" ? "Description" : "Simple English meaning"}>{entry.definition}</Row>
          {entry.kind === "word" && (
            <>
              <Row label="Synonyms">{entry.synonyms.length ? entry.synonyms.join(", ") : none}</Row>
              <Row label="Antonyms">{entry.antonyms.length ? entry.antonyms.join(", ") : none}</Row>
            </>
          )}
          {entry.kind === "spelling" && <Row label="Common wrong spellings">{entry.variants.join(", ")}</Row>}
          {entry.kind === "idiom" && entry.variants.length > 0 && <Row label="Similar phrases">{entry.variants.join(", ")}</Row>}
          <Row label="Example (English)">{entry.example ? <em>“{entry.example}”</em> : none}</Row>
          <Row label="Example (Hindi)" hindi>
            {entry.exampleHindi || none}
          </Row>
        </dl>
      </section>

      {diagrams.length > 0 && (
        <section className="space-y-4">
          <h2 className={ui.h2}>Diagram</h2>
          {diagrams.map((diagram) => (
            <MermaidDiagram key={diagram.title} code={diagram.code} title={diagram.title} />
          ))}
        </section>
      )}

      {entry.kind !== "idiom" && (
        <section className="card space-y-3 p-5">
          <h2 className={ui.h2}>Pronunciation and dictionary</h2>
          <WordLookup initialWord={entry.headword} />
        </section>
      )}

      <PracticePlayer
        query={{ topic: topicsForKind[entry.kind].join(","), kind: entry.kind, count: 5 }}
        title="Practise similar questions"
        description={`Five ${kindLabel[entry.kind].toLowerCase()} questions.`}
      />
    </div>
  );
}
