"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/content-cards";

type Article = {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  color: string;
  slug: string | null;
};

const allArticles = "All";
const pageSize = 12;

// Button label -> article categories. Anything not listed is still under "All".
const filters: Record<string, string[]> = {
  DSA: ["Data Structures", "Algorithms"],
  "Operating Systems": ["Operating Systems"],
  Networks: ["Computer Networks"],
  DBMS: ["DBMS"],
  Programming: ["Programming"],
  ".NET": ["DotNet"],
  DevOps: ["DevOps"],
  Career: ["Career"],
};

export function BlogFilterList({ articles }: { articles: Article[] }) {
  const [activeFilter, setActiveFilter] = useState(allArticles);
  const [limit, setLimit] = useState(pageSize);

  const visibleFilters = useMemo(
    () =>
      [allArticles, ...Object.keys(filters)]
        .map((label) => ({ label, count: articles.filter((article) => matches(article, label)).length }))
        .filter(({ count }) => count > 0),
    [articles],
  );
  const filteredArticles = useMemo(
    () => articles.filter((article) => matches(article, activeFilter)),
    [activeFilter, articles],
  );

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {visibleFilters.map(({ label, count }) => (
          <button
            key={label}
            type="button"
            aria-pressed={activeFilter === label}
            onClick={() => {
              setActiveFilter(label);
              setLimit(pageSize);
            }}
            className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
              activeFilter === label
                ? "bg-violet-600 !text-white"
                : "border border-line text-gray-400 hover:border-violet-500/60 hover:text-white"
            }`}
          >
            {label} <span className="ml-1 opacity-70">{count}</span>
          </button>
        ))}
      </div>

      <h2 className="sr-only">{activeFilter}</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.slice(0, limit).map((article) => (
          <ArticleCard key={article.title} article={article} />
        ))}
      </div>
      {filteredArticles.length > limit ? (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setLimit(filteredArticles.length)} className="button-secondary">
            Show {filteredArticles.length - limit} more
          </button>
        </div>
      ) : null}
    </>
  );
}

function matches(article: Article, label: string) {
  return label === allArticles || filters[label].includes(article.category);
}
