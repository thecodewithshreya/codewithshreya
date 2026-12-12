"use client";

import { ExternalLink, LoaderCircle, Search, Volume2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { DictionaryEntry } from "@/lib/english/services/dictionary-api";
import type { ApiResult } from "@/lib/english/services/http";
import type { VocabEntry } from "@/lib/english/types";
import { ui } from "@/lib/english/ui";

// Live English details for a word from the free Dictionary API and Datamuse.
// Hindi is shown only when the word is in our own database; nothing is
// machine-translated or made up here.

type LookupResponse = {
  word: string;
  local: VocabEntry | null;
  dictionary: ApiResult<DictionaryEntry>;
  datamuse: { synonyms: ApiResult<string[]>; antonyms: ApiResult<string[]>; related: ApiResult<string[]> };
};

function sourceNote(result: ApiResult<unknown>) {
  if (result.status === "ok" || result.status === "not_found") {
    return result.source === "stale-cache" ? "saved copy (service unavailable)" : result.source === "cache" ? "cached" : "live";
  }
  return result.status === "disabled" ? "turned off" : "unavailable";
}

function WordList({ title, result, tone }: { title: string; result: ApiResult<string[]>; tone: "blue" | "purple" | "neutral" }) {
  const chip = tone === "blue" ? ui.chip : tone === "purple" ? ui.chipPurple : ui.chipNeutral;
  return (
    <div>
      <p className="text-xs font-semibold text-slate-700 dark:text-gray-200">
        {title} <span className="font-normal text-slate-500 dark:text-gray-400">· Datamuse, {sourceNote(result)}</span>
      </p>
      {result.status === "ok" && result.data.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {result.data.map((word) => (
            <span key={word} className={chip}>
              {word}
            </span>
          ))}
        </div>
      ) : (
        <p className={`mt-1 ${ui.small}`}>{result.status === "ok" || result.status === "not_found" ? "None found." : "Not available right now."}</p>
      )}
    </div>
  );
}

export function WordLookup({ initialWord = "", showSearch = false }: { initialWord?: string; showSearch?: boolean }) {
  const [word, setWord] = useState(initialWord);
  const [data, setData] = useState<LookupResponse | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const lookup = useCallback(async (value: string) => {
    const query = value.trim();
    if (!query) return;
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch(`/api/english/lookup?word=${encodeURIComponent(query)}`);
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setStatus("error");
        setMessage(body?.error ?? (response.status === 429 ? "Too many lookups. Please wait a few minutes." : "Lookup failed."));
        return;
      }
      setData(body as LookupResponse);
      setStatus("idle");
    } catch {
      setStatus("error");
      setMessage("Lookup failed. Check your connection.");
    }
  }, []);

  useEffect(() => {
    if (initialWord && !showSearch) void lookup(initialWord);
  }, [initialWord, showSearch, lookup]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void lookup(word);
  }

  const dictionary = data?.dictionary;

  return (
    <div className="space-y-4">
      {showSearch && (
        <form onSubmit={onSubmit} className="flex gap-2" role="search">
          <label htmlFor="word-lookup" className="sr-only">
            Look up an English word
          </label>
          <input
            id="word-lookup"
            value={word}
            onChange={(event) => setWord(event.target.value)}
            placeholder="Look up any English word"
            maxLength={49}
            className={ui.input}
          />
          <button type="submit" className={ui.primary} disabled={status === "loading"}>
            {status === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            <span className="hidden sm:inline">Look up</span>
          </button>
        </form>
      )}

      {status === "loading" && !showSearch && (
        <p className={`flex items-center gap-2 ${ui.muted}`}>
          <LoaderCircle className="h-4 w-4 animate-spin" /> Looking up pronunciation and related words…
        </p>
      )}
      {status === "error" && <p className="text-sm text-rose-700 dark:text-rose-300">{message}</p>}

      {data && (
        <div className="space-y-4">
          {showSearch && (
            <div className="rounded-lg border border-line p-3">
              {data.local ? (
                <p className={ui.body}>
                  <Link href={`/english/word/${data.local.id}`} className={ui.link}>
                    {data.local.headword}
                  </Link>{" "}
                  — <span lang="hi" className={ui.hindi}>{data.local.hindi}</span>
                  {data.local.transliteration && <span className={ui.small}> ({data.local.transliteration})</span>}
                </p>
              ) : (
                <p className={ui.small}>
                  “{data.word}” is not in our Hindi word list yet, so no Hindi meaning is shown. The English details below come from free dictionaries.
                </p>
              )}
            </div>
          )}

          {dictionary?.status === "ok" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-lg font-bold text-slate-950 dark:text-white">{dictionary.data.word || data.word}</span>
                {dictionary.data.phonetic && <span className="font-mono text-sm text-slate-600 dark:text-gray-300">{dictionary.data.phonetic}</span>}
                {dictionary.data.audio && (
                  <>
                    <button
                      type="button"
                      className={`${ui.secondary} !px-3 !py-1.5 text-xs`}
                      onClick={() => {
                        audioRef.current ??= new Audio();
                        audioRef.current.src = dictionary.data.audio;
                        void audioRef.current.play().catch(() => setMessage("Audio could not play."));
                      }}
                    >
                      <Volume2 className="h-4 w-4" /> Listen
                    </button>
                  </>
                )}
                <span className={ui.small}>Free Dictionary API · {sourceNote(dictionary)}</span>
              </div>
              {dictionary.data.meanings.map((meaning) => (
                <div key={meaning.partOfSpeech}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-purple-700 dark:text-purple-300">{meaning.partOfSpeech}</p>
                  <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-slate-700 dark:text-gray-200">
                    {meaning.definitions.slice(0, 3).map((definition) => (
                      <li key={definition.definition}>
                        {definition.definition}
                        {definition.example && <span className="block italic text-slate-500 dark:text-gray-400">“{definition.example}”</span>}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
              {dictionary.data.sourceUrl && (
                <a href={dictionary.data.sourceUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 text-xs ${ui.link}`}>
                  Source <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ) : (
            dictionary && (
              <p className={ui.small}>
                Free Dictionary API: {dictionary.status === "not_found" ? "no entry for this word." : `${sourceNote(dictionary)}.`}
              </p>
            )
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <WordList title="Synonyms" result={data.datamuse.synonyms} tone="blue" />
            <WordList title="Antonyms" result={data.datamuse.antonyms} tone="purple" />
            <WordList title="Related words" result={data.datamuse.related} tone="neutral" />
          </div>
          <p className={ui.small}>
            English data from the{" "}
            <a href="https://dictionaryapi.dev/" target="_blank" rel="noopener noreferrer" className={ui.link}>
              Free Dictionary API
            </a>{" "}
            and the{" "}
            <a href="https://www.datamuse.com/api/" target="_blank" rel="noopener noreferrer" className={ui.link}>
              Datamuse API
            </a>
            . Hindi meanings come only from the CodeWithShreya word list.
          </p>
        </div>
      )}
    </div>
  );
}
