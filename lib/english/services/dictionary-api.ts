import { englishApiConfig, type EnglishApiConfig } from "@/lib/english/services/config";
import { cached, getJson, type ApiResult } from "@/lib/english/services/http";

// Free Dictionary API (https://dictionaryapi.dev): English definitions,
// phonetics, pronunciation audio, parts of speech, examples, synonyms and
// antonyms. It has no Hindi; Hindi comes from the local database only.

export type DictionaryMeaning = {
  partOfSpeech: string;
  definitions: { definition: string; example?: string }[];
  synonyms: string[];
  antonyms: string[];
};

export type DictionaryEntry = {
  word: string;
  phonetic: string;
  audio: string; // https URL or ""
  meanings: DictionaryMeaning[];
  sourceUrl: string;
  license: string;
};

const strings = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim() !== "") : [];
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const unique = (items: string[]) => [...new Set(items)];

function httpsAudio(value: string) {
  if (!value) return "";
  const url = value.startsWith("//") ? `https:${value}` : value;
  return /^https:\/\//.test(url) ? url : "";
}

// Merges the API's array of entries into one, keeping only fields we show.
export function normalizeDictionary(body: unknown): DictionaryEntry | null {
  if (!Array.isArray(body) || body.length === 0) return null;
  const entries = body.filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null);
  if (entries.length === 0) return null;

  const phonetics = entries.flatMap((entry) => (Array.isArray(entry.phonetics) ? entry.phonetics : [])) as Record<string, unknown>[];
  const withAudio = phonetics.find((item) => httpsAudio(text(item?.audio)));
  const meanings = new Map<string, DictionaryMeaning>();

  for (const entry of entries) {
    for (const raw of (Array.isArray(entry.meanings) ? entry.meanings : []) as Record<string, unknown>[]) {
      const partOfSpeech = text(raw?.partOfSpeech) || "other";
      const meaning = meanings.get(partOfSpeech) ?? { partOfSpeech, definitions: [], synonyms: [], antonyms: [] };
      for (const definition of (Array.isArray(raw.definitions) ? raw.definitions : []) as Record<string, unknown>[]) {
        const value = text(definition?.definition);
        if (!value) continue;
        const example = text(definition.example);
        meaning.definitions.push(example ? { definition: value, example } : { definition: value });
        meaning.synonyms.push(...strings(definition.synonyms));
        meaning.antonyms.push(...strings(definition.antonyms));
      }
      meaning.synonyms = unique([...meaning.synonyms, ...strings(raw.synonyms)]).slice(0, 15);
      meaning.antonyms = unique([...meaning.antonyms, ...strings(raw.antonyms)]).slice(0, 15);
      meaning.definitions = meaning.definitions.slice(0, 5);
      meanings.set(partOfSpeech, meaning);
    }
  }

  const first = entries[0];
  const license = first.license as Record<string, unknown> | undefined;
  return {
    word: text(first.word),
    phonetic: text(first.phonetic) || text(phonetics.find((item) => text(item?.text))?.text),
    audio: httpsAudio(text(withAudio?.audio)),
    meanings: [...meanings.values()].filter((meaning) => meaning.definitions.length > 0),
    sourceUrl: strings(first.sourceUrls)[0] ?? "",
    license: text(license?.name),
  };
}

export class DictionaryApiService {
  constructor(private readonly config: EnglishApiConfig = englishApiConfig(), private readonly fetchImpl?: typeof fetch) {}

  async lookup(word: string): Promise<ApiResult<DictionaryEntry>> {
    if (!this.config.dictionary.enabled) return { status: "disabled" };
    const key = word.trim().toLowerCase();
    return cached<DictionaryEntry>("dictionary", key, this.config.cacheHours, async () => {
      const response = await getJson(`${this.config.dictionary.baseUrl}/${encodeURIComponent(key)}`, {
        timeoutMs: this.config.timeoutMs,
        retries: this.config.retries,
        fetchImpl: this.fetchImpl,
      });
      if (response.notFound) return { notFound: true };
      const entry = normalizeDictionary(response.body);
      return entry ? { notFound: false, data: entry } : { notFound: true };
    });
  }
}
