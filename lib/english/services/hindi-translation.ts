import { englishApiConfig, type EnglishApiConfig } from "@/lib/english/services/config";
import { cached, getJson, type ApiResult } from "@/lib/english/services/http";
import type { VocabEntry } from "@/lib/english/types";

// Hindi for the English module. Learners only ever see Hindi stored in the
// local database (written or corrected by an admin), never machine output.
// If HINDI_TRANSLATION_PROVIDER=mymemory, admins can ask for a free machine
// suggestion to review before saving it.

export type HindiDetails = Pick<VocabEntry, "hindi" | "transliteration" | "exampleHindi" | "literal">;

export type HindiSuggestion = { text: string; provider: "mymemory"; match: number | null };

export function normalizeMyMemory(body: unknown): string | null {
  if (typeof body !== "object" || body === null) return null;
  const record = body as { responseStatus?: unknown; responseData?: { translatedText?: unknown } };
  const status = Number(record.responseStatus);
  const translated = record.responseData?.translatedText;
  if (status !== 200 || typeof translated !== "string") return null;
  const text = translated.trim();
  // MyMemory reports quota and errors as text in the same field.
  if (!text || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE PAIR/i.test(text)) return null;
  return text;
}

export class HindiTranslationService {
  constructor(private readonly config: EnglishApiConfig = englishApiConfig(), private readonly fetchImpl?: typeof fetch) {}

  get suggestionsEnabled() {
    return this.config.translation.provider !== "none";
  }

  // The Hindi stored for an entry. Empty fields stay empty: nothing is invented.
  fromEntry(entry: VocabEntry | null): HindiDetails | null {
    if (!entry) return null;
    return { hindi: entry.hindi, transliteration: entry.transliteration, exampleHindi: entry.exampleHindi, literal: entry.literal };
  }

  async suggest(text: string): Promise<ApiResult<HindiSuggestion>> {
    if (this.config.translation.provider === "none") return { status: "disabled" };
    const query = text.trim().slice(0, 450); // MyMemory accepts up to 500 bytes
    const { myMemoryUrl, myMemoryEmail } = this.config.translation;
    const params = new URLSearchParams({ q: query, langpair: "en|hi" });
    if (myMemoryEmail) params.set("de", myMemoryEmail);

    return cached<HindiSuggestion>("mymemory", query.toLowerCase(), this.config.cacheHours, async () => {
      const response = await getJson(`${myMemoryUrl}?${params}`, {
        timeoutMs: this.config.timeoutMs,
        retries: this.config.retries,
        fetchImpl: this.fetchImpl,
      });
      if (response.notFound) return { notFound: true };
      const translated = normalizeMyMemory(response.body);
      if (!translated) throw new Error("No usable translation");
      return { notFound: false, data: { text: translated, provider: "mymemory" as const, match: null } };
    });
  }
}
