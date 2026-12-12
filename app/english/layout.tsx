import type { ReactNode } from "react";
import { EnglishProvider } from "@/components/english/english-provider";
import { EnglishSubnav } from "@/components/english/english-subnav";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <EnglishProvider>
      <div className="container-page space-y-8 py-8">
        <EnglishSubnav />
        {children}
        <p className="border-t border-line pt-4 text-xs text-slate-500 dark:text-gray-400">
          Word list, Hindi meanings and examples by CodeWithShreya. Pronunciation and extra English data from the{" "}
          <a href="https://dictionaryapi.dev/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            Free Dictionary API
          </a>{" "}
          and the{" "}
          <a href="https://www.datamuse.com/api/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            Datamuse API
          </a>
          . Diagrams drawn with{" "}
          <a href="https://mermaid.js.org/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            Mermaid
          </a>
          .
        </p>
      </div>
    </EnglishProvider>
  );
}
