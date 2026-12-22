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
