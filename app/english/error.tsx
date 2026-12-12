"use client";

import Link from "next/link";
import { ui } from "@/lib/english/ui";

export default function EnglishError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="card max-w-xl p-6">
      <h1 className={ui.h2}>Something went wrong</h1>
      <p className={`mt-2 ${ui.body}`}>This English page could not load. Your saved progress is safe in this browser.</p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={reset} className={ui.primary}>
          Try again
        </button>
        <Link href="/english" className={ui.secondary}>
          English home
        </Link>
      </div>
    </div>
  );
}
