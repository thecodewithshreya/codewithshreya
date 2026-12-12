import { englishApiConfig, type EnglishApiConfig } from "@/lib/english/services/config";
import { cached, getJson, type ApiResult } from "@/lib/english/services/http";

// Datamuse API (https://www.datamuse.com/api/): synonyms (rel_syn), antonyms
// (rel_ant) and related words (ml). Free without a key until 1 February 2027
// (100,000 requests a day); after that set DATAMUSE_API_KEY.

export type DatamuseRelation = "synonyms" | "antonyms" | "related";

const relationParam: Record<DatamuseRelation, string> = { synonyms: "rel_syn", antonyms: "rel_ant", related: "ml" };

export function normalizeDatamuse(body: unknown, exclude: string, max: number) {
  if (!Array.isArray(body)) return [];
  const seen = new Set([exclude.toLowerCase()]);
  const words: string[] = [];
  for (const item of body) {
    const word = typeof item?.word === "string" ? item.word.trim() : "";
    if (!word || seen.has(word.toLowerCase())) continue;
    seen.add(word.toLowerCase());
    words.push(word);
    if (words.length === max) break;
  }
  return words;
}

export class DatamuseApiService {
  constructor(private readonly config: EnglishApiConfig = englishApiConfig(), private readonly fetchImpl?: typeof fetch) {}

  url(relation: DatamuseRelation, word: string) {
    const { baseUrl, apiKey, apiKeyParam, maxResults } = this.config.datamuse;
    const params = new URLSearchParams({ [relationParam[relation]]: word, max: String(maxResults) });
    if (apiKey) params.set(apiKeyParam, apiKey);
    return `${baseUrl}/words?${params}`;
  }

  async words(relation: DatamuseRelation, word: string): Promise<ApiResult<string[]>> {
    if (!this.config.datamuse.enabled) return { status: "disabled" };
    const key = word.trim().toLowerCase();
    return cached<string[]>(`datamuse-${relation}`, key, this.config.cacheHours, async () => {
      const response = await getJson(this.url(relation, key), {
        timeoutMs: this.config.timeoutMs,
        retries: this.config.retries,
        fetchImpl: this.fetchImpl,
      });
      if (response.notFound) return { notFound: true };
      return { notFound: false, data: normalizeDatamuse(response.body, key, this.config.datamuse.maxResults) };
    });
  }

  async all(word: string) {
    const [synonyms, antonyms, related] = await Promise.all([
      this.words("synonyms", word),
      this.words("antonyms", word),
      this.words("related", word),
    ]);
    return { synonyms, antonyms, related };
  }
}
