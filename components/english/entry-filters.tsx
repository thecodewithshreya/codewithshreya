import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { difficulties, difficultyLabel, type EntryFilter, type ExamCategory } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

// Plain GET form, so search and filters work without JavaScript and the URL
// can be shared.
export function EntryFilters({
  action,
  filter,
  categories,
  anchor,
}: {
  action: string;
  filter: EntryFilter;
  categories: ExamCategory[];
  anchor?: string;
}) {
  return (
    <form action={anchor ? `${action}#${anchor}` : action} method="get" className="grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]" role="search">
      <label className="sr-only" htmlFor={`q-${action}`}>
        Search
      </label>
      <input id={`q-${action}`} name="q" defaultValue={filter.q ?? ""} placeholder="Search English or Hindi" maxLength={80} className={ui.input} />
      <label className="sr-only" htmlFor={`difficulty-${action}`}>
        Difficulty
      </label>
      <select id={`difficulty-${action}`} name="difficulty" defaultValue={filter.difficulty ?? ""} className={ui.select}>
        <option value="">All levels</option>
        {difficulties.map((level) => (
          <option key={level} value={level}>
            {difficultyLabel[level]}
          </option>
        ))}
      </select>
      <label className="sr-only" htmlFor={`category-${action}`}>
        Exam
      </label>
      <select id={`category-${action}`} name="category" defaultValue={filter.category ?? ""} className={ui.select}>
        <option value="">All exams</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>
      <button type="submit" className={ui.primary}>
        <Search className="h-4 w-4" /> Filter
      </button>
    </form>
  );
}

export function Pagination({ page, pageCount, href }: { page: number; pageCount: number; href: (page: number) => string }) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-2">
      {page > 1 ? (
        <Link href={href(page - 1)} className={ui.secondary}>
          <ChevronLeft className="h-4 w-4" /> Previous
        </Link>
      ) : (
        <span />
      )}
      <span className={ui.small}>
        Page {page} of {pageCount}
      </span>
      {page < pageCount ? (
        <Link href={href(page + 1)} className={ui.secondary}>
          Next <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
