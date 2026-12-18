"use client";

import { ListTree } from "lucide-react";
import { useEffect, useState } from "react";
import type { ArticleHeading } from "@/lib/headings";

// Headings this far from the top of the viewport (px) count as "being read".
const ACTIVE_OFFSET = 140;

// Small screens: a collapsible box above the article. Native <details>, so it
// works without JavaScript and stays out of the way when closed.
export function ArticleToc({ headings }: { headings: ArticleHeading[] }) {
  if (headings.length < 3) {
    return null;
  }

  return (
    <nav aria-label="On this page" className="mt-8 lg:hidden">
      <details className="group card px-5 py-4">
        <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          <ListTree size={16} className="text-violet-300" />
          On this page
          <span className="font-normal text-gray-500">({headings.length} sections)</span>
          <span className="ml-auto text-gray-500 transition group-open:rotate-90" aria-hidden="true">
            ›
          </span>
        </summary>
        <ol className="mt-4 space-y-2 border-l border-line pl-4 text-sm">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a href={`#${heading.id}`} className="text-gray-400 transition hover:text-violet-300">
                {heading.text}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}

// Large screens: an always-open sticky sidebar that highlights the section
// currently on screen, like the "In this article" list on documentation sites.
export function ArticleTocSidebar({ headings }: { headings: ArticleHeading[] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      let current = headings[0]?.id;
      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= ACTIVE_OFFSET) {
          current = heading.id;
        }
      }
      setActiveId(current);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings]);

  if (headings.length < 3) {
    return null;
  }

  return (
    <aside className="hidden lg:block">
      <nav
        aria-label="On this page"
        className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 pr-2"
      >
        <p className="flex items-center gap-2 text-sm font-semibold">
          <ListTree size={16} className="text-violet-300" />
          On this page
        </p>
        <ol className="mt-4 border-l border-line text-sm">
          {headings.map((heading) => {
            const active = heading.id === activeId;
            return (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  aria-current={active ? "location" : undefined}
                  className={`-ml-px block border-l-2 py-1.5 pl-4 leading-snug transition ${
                    active
                      ? "border-violet-500 font-medium text-violet-300"
                      : "border-transparent text-gray-400 hover:border-gray-500 hover:text-violet-300"
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
