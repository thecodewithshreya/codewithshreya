import type { ArticleSummary } from "@/lib/dynamic-content";
import { contentForSubject, subjectsForTrack, type Subject } from "@/lib/subjects";

// Articles that share a GATE subject's category but are not on the syllabus.
const notOnSyllabus = new Set(["fix-full-c-drive-windows-11"]);

export type SubjectNotes = { subject: Subject; notes: ArticleSummary[] };

// Written articles grouped by GATE subject, in syllabus order. A subject with
// no articles is left out and appears by itself once one is published.
export function gateNotes(articles: ArticleSummary[]): SubjectNotes[] {
  return subjectsForTrack("gate")
    .map((subject) => ({
      subject,
      notes: contentForSubject(subject, { articles, videos: [], quizzes: [] }).articles.filter(
        (article) => article.slug && !notOnSyllabus.has(article.slug),
      ),
    }))
    .filter(({ notes }) => notes.length > 0);
}

export type NoteSection = { title: string; notes: ArticleSummary[] };

// A subject that covers several categories (Data Structures, Algorithms) is
// shown in parts; any other subject is one untitled part.
export function noteSections({ subject, notes }: SubjectNotes): NoteSection[] {
  const sections = subject.articleCategories
    .map((category) => ({ title: category, notes: notes.filter((note) => note.category === category) }))
    .filter((section) => section.notes.length > 0);
  return sections.length > 1 ? sections : [{ title: "", notes }];
}

export type NotePosition = {
  subject: Subject;
  number: number;
  total: number;
  previous: ArticleSummary | null;
  next: ArticleSummary | null;
};

// Where an article sits in its subject's notes, or null if it is not a GATE note.
export function notePosition(articles: ArticleSummary[], slug: string): NotePosition | null {
  for (const group of gateNotes(articles)) {
    const notes = noteSections(group).flatMap((section) => section.notes);
    const index = notes.findIndex((note) => note.slug === slug);
    if (index >= 0) {
      return {
        subject: group.subject,
        number: index + 1,
        total: notes.length,
        previous: notes[index - 1] ?? null,
        next: notes[index + 1] ?? null,
      };
    }
  }
  return null;
}

// One article from each category first, so a short list is not all one topic.
export function pickVaried<T extends { category: string }>(articles: T[], count: number): T[] {
  const seen = new Set<string>();
  const first = articles.filter((article) => !seen.has(article.category) && seen.add(article.category));
  return [...first, ...articles.filter((article) => !first.includes(article))].slice(0, count);
}
