import type { Metadata } from "next";
import { EntryFilters, Pagination } from "@/components/english/entry-filters";
import { EntryTable } from "@/components/english/entry-table";
import { FlashcardDeck } from "@/components/english/flashcard-deck";
import { MermaidDiagram } from "@/components/english/mermaid-diagram";
import { PracticePlayer } from "@/components/english/practice-player";
import { WordLookup } from "@/components/english/word-lookup";
import { filterFromParams } from "@/lib/english/api";
import { getCategories, getEntryPage, getEntryPool } from "@/lib/english/content";
import { DiagramGeneratorService } from "@/lib/english/services/diagram-generator";
import { ui } from "@/lib/english/ui";

export const metadata: Metadata = {
  title: "Vocabulary Practice with Hindi Meanings",
  description: "Exam vocabulary with Hindi meanings, word groups by similar meaning, dictionary lookup, flashcards and practice questions.",
  alternates: { canonical: "/english/vocabulary" },
};

export const dynamic = "force-dynamic";

export default async function VocabularyPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const filter = { ...filterFromParams(params), kind: "word" as const };
  const [page, categories, pool] = await Promise.all([getEntryPage(filter), getCategories(), getEntryPool({ kind: "word" })]);
  const groups = DiagramGeneratorService.groupsMindmap(pool.entries);
  const href = (target: number) => {
    const query = new URLSearchParams();
    if (filter.q) query.set("q", filter.q);
    if (filter.difficulty) query.set("difficulty", filter.difficulty);
    if (filter.category) query.set("category", filter.category);
    if (target > 1) query.set("page", String(target));
    return `/english/vocabulary${query.size ? `?${query}` : ""}#table`;
  };

  return (
    <div className="space-y-10">
      <header className="max-w-3xl">
        <p className={ui.eyebrow}>English preparation</p>
        <h1 className={`mt-2 ${ui.h1}`}>
          Vocabulary practice <span lang="hi" className="text-2xl font-bold text-purple-700 dark:text-purple-300">(शब्दावली)</span>
        </h1>
        <p className={`mt-3 ${ui.body}`}>
          Every word with its Hindi meaning, pronunciation, synonyms and antonyms. Learn words in groups of similar meaning, look up any other word, and
          practise with mixed questions.
        </p>
      </header>

      <section className="card space-y-3 p-5">
        <h2 className={ui.h2}>Look up a word</h2>
        <p className={ui.muted}>Pronunciation, English meanings and related words from free dictionaries.</p>
        <WordLookup showSearch />
      </section>

      {groups && (
        <section className="space-y-3">
          <h2 className={ui.h2}>Word groups</h2>
          <p className={ui.muted}>Words that share a meaning are grouped together, so learning one helps you remember the others.</p>
          <MermaidDiagram code={groups.code} title={groups.title} />
        </section>
      )}

      <section id="table" className="scroll-mt-24 space-y-4">
        <h2 className={ui.h2}>All words</h2>
        <EntryFilters action="/english/vocabulary" filter={filter} categories={categories} anchor="table" />
        <EntryTable entries={page.entries} variant="words" />
        <Pagination page={page.page} pageCount={page.pageCount} href={href} />
      </section>

      <section className="space-y-4">
        <h2 className={ui.h2}>Flashcards</h2>
        <FlashcardDeck entries={page.entries.slice(0, 20)} title="Vocabulary" />
      </section>

      <PracticePlayer query={{ topic: "meaning,synonym,antonym,fill_blank", difficulty: filter.difficulty, category: filter.category, count: 10 }} title="Mixed vocabulary practice" description="Meanings, synonyms, antonyms and fill in the blanks." />
    </div>
  );
}
