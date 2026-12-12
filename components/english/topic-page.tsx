import { BookOpen, Layers, ListChecks, Network, RotateCcw, Table2, Quote } from "lucide-react";
import Link from "next/link";
import { EntryFilters, Pagination } from "@/components/english/entry-filters";
import { EntryTable, type TableVariant } from "@/components/english/entry-table";
import { FlashcardDeck } from "@/components/english/flashcard-deck";
import { MermaidDiagram } from "@/components/english/mermaid-diagram";
import { PracticePlayer } from "@/components/english/practice-player";
import { filterFromParams } from "@/lib/english/api";
import { getCategories, getEntriesByIds, getEntryPage } from "@/lib/english/content";
import { DiagramGeneratorService, type Diagram } from "@/lib/english/services/diagram-generator";
import type { EntryFilter, PracticeTopic, VocabEntry } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

// One layout for every topic page: explanation, diagram view, vocabulary
// table, examples, practice MCQs, flashcards and revision.

export type TopicConfig = {
  path: string;
  title: string;
  hindiTitle: string;
  intro: string[];
  tips: string[];
  filter: Pick<EntryFilter, "kind" | "has">;
  variant: TableVariant;
  practiceTopics: PracticeTopic[];
  diagramFor: (entry: VocabEntry) => Diagram | null;
};

type SearchParams = Record<string, string | string[] | undefined>;

const sections = [
  { id: "explanation", label: "Explanation", icon: BookOpen },
  { id: "diagram", label: "Diagram", icon: Network },
  { id: "table", label: "Word table", icon: Table2 },
  { id: "examples", label: "Examples", icon: Quote },
  { id: "practice", label: "Practice", icon: ListChecks },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "revise", label: "Revise", icon: RotateCcw },
];

export async function TopicPage({ config, searchParams }: { config: TopicConfig; searchParams: SearchParams }) {
  const filter = { ...filterFromParams(searchParams), ...config.filter };
  const [page, categories] = await Promise.all([getEntryPage(filter), getCategories()]);
  const diagramId = typeof searchParams.diagram === "string" ? searchParams.diagram : "";
  const chosen = diagramId ? (await getEntriesByIds([diagramId]))[0] : undefined;
  const featured = chosen && chosen.kind === config.filter.kind ? chosen : page.entries.find((entry) => config.diagramFor(entry));
  const featuredDiagram = featured ? config.diagramFor(featured) : null;
  const overview = DiagramGeneratorService.topicOverview(config.title, page.entries);
  const examples = page.entries.filter((entry) => entry.example).slice(0, 6);
  const practiceQuery = {
    topic: config.practiceTopics.join(","),
    difficulty: filter.difficulty,
    category: filter.category,
    count: 10,
  };
  const keep = (extra: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries({ q: filter.q, difficulty: filter.difficulty, category: filter.category, page: page.page, ...extra })) {
      if (value !== undefined && value !== "" && !(key === "page" && value === 1)) params.set(key, String(value));
    }
    const query = params.toString();
    return query ? `${config.path}?${query}` : config.path;
  };

  return (
    <div className="space-y-10">
      <header>
        <p className={ui.eyebrow}>English preparation</p>
        <h1 className={`mt-2 ${ui.h1}`}>
          {config.title} <span lang="hi" className="text-2xl font-bold text-purple-700 dark:text-purple-300">({config.hindiTitle})</span>
        </h1>
        <p className={`mt-3 max-w-3xl ${ui.body}`}>{config.intro[0]}</p>
        <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-2">
          {sections.map(({ id, label, icon: Icon }) => (
            <a key={id} href={`#${id}`} className={ui.chipNeutral + " gap-1.5 !py-1 hover:border-blue-400"}>
              <Icon className="h-3.5 w-3.5" /> {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="explanation" className="scroll-mt-24">
        <div className="card grid gap-6 p-5 md:grid-cols-2">
          <div>
            <h2 className={ui.h2}>What it means</h2>
            {config.intro.slice(1).map((paragraph) => (
              <p key={paragraph} className={`mt-3 ${ui.body}`}>
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h2 className={ui.h2}>How to answer in the exam</h2>
            <ul className="mt-3 space-y-2">
              {config.tips.map((tip) => (
                <li key={tip} className={`flex gap-2 ${ui.body}`}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-300" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="diagram" className="scroll-mt-24 space-y-4">
        <h2 className={ui.h2}>Diagram view</h2>
        {featuredDiagram ? (
          <MermaidDiagram code={featuredDiagram.code} title={featuredDiagram.title} caption="Zoom with the buttons, scroll sideways on a phone, or download the diagram." />
        ) : (
          <p className={ui.muted}>No diagram for these filters.</p>
        )}
        {page.entries.length > 1 && (
          <div>
            <p className={ui.small}>Show the diagram for another word:</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {page.entries.filter((entry) => config.diagramFor(entry)).slice(0, 16).map((entry) => (
                <Link
                  key={entry.id}
                  href={`${keep({ diagram: entry.id })}#diagram`}
                  scroll={false}
                  className={entry.id === featured?.id ? ui.chip : `${ui.chipNeutral} hover:border-blue-400`}
                >
                  {entry.headword.length > 32 ? `${entry.headword.slice(0, 30)}…` : entry.headword}
                </Link>
              ))}
            </div>
          </div>
        )}
        {overview && <MermaidDiagram code={overview.code} title={`${config.title} on this page`} />}
      </section>

      <section id="table" className="scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className={ui.h2}>Vocabulary table</h2>
          <p className={ui.small}>
            {page.total} {page.total === 1 ? "entry" : "entries"}
            {page.fromStarterSet ? " · starter set" : ""}
          </p>
        </div>
        <EntryFilters action={config.path} filter={filter} categories={categories} anchor="table" />
        <EntryTable entries={page.entries} variant={config.variant} />
        <Pagination page={page.page} pageCount={page.pageCount} href={(target) => `${keep({ page: target })}#table`} />
      </section>

      <section id="examples" className="scroll-mt-24 space-y-4">
        <h2 className={ui.h2}>Examples</h2>
        {examples.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {examples.map((entry) => (
              <div key={entry.id} className="rounded-xl border border-line p-4">
                <p className="text-sm font-bold text-slate-950 dark:text-white">
                  {entry.headword} <span lang="hi" className="font-medium text-blue-700 dark:text-blue-300">— {entry.hindi}</span>
                </p>
                <p className="mt-2 text-sm italic text-slate-700 dark:text-gray-200">“{entry.example}”</p>
                {entry.exampleHindi && (
                  <p lang="hi" className="mt-1 text-sm text-slate-600 dark:text-gray-300">
                    {entry.exampleHindi}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className={ui.muted}>No examples on this page.</p>
        )}
      </section>

      <section id="practice" className="scroll-mt-24">
        <PracticePlayer
          query={practiceQuery}
          title="Practice MCQs"
          description={`Ten ${config.title.toLowerCase()} questions${filter.difficulty ? ` (${filter.difficulty})` : ""}. Each answer is explained.`}
        />
      </section>

      <section id="flashcards" className="scroll-mt-24 space-y-4">
        <h2 className={ui.h2}>Flashcards</h2>
        <FlashcardDeck entries={page.entries.slice(0, 20)} title={config.title} />
      </section>

      <section id="revise" className="scroll-mt-24">
        <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className={ui.h2}>Revise your mistakes</h2>
            <p className={`mt-1 ${ui.muted}`}>Practise the words you answered wrongly or marked “still learning”.</p>
          </div>
          <Link href="/english/practice?mode=revision" className={ui.primary}>
            <RotateCcw className="h-4 w-4" /> Start revision
          </Link>
        </div>
      </section>
    </div>
  );
}
