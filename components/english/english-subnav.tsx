"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const englishLinks = [
  { href: "/english", label: "Dashboard" },
  { href: "/english/vocabulary", label: "Vocabulary" },
  { href: "/english/synonyms", label: "Synonyms" },
  { href: "/english/antonyms", label: "Antonyms" },
  { href: "/english/idioms", label: "Idioms & Phrases" },
  { href: "/english/one-word", label: "One Word" },
  { href: "/english/spelling", label: "Spelling" },
  { href: "/english/practice", label: "Practice" },
  { href: "/english/daily", label: "Daily" },
  { href: "/english/mock-tests", label: "Mock Tests" },
  { href: "/english/bookmarks", label: "Bookmarks" },
  { href: "/english/progress", label: "Progress" },
];

export function EnglishSubnav() {
  const pathname = usePathname();
  return (
    <nav aria-label="English preparation" className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      <ul className="flex min-w-max gap-1.5">
        {englishLinks.map((link) => {
          const active = link.href === "/english" ? pathname === "/english" : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition ${
                  active
                    ? "border-blue-600 bg-blue-600 font-semibold !text-white"
                    : "border-line text-slate-600 hover:border-blue-400 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-200"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
