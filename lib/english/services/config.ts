// Configuration for the free external APIs used by the English module. Every
// value can be changed through environment variables; none of them needs a
// paid plan, and no key is hard-coded.

function numberFrom(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export type TranslationProvider = "none" | "mymemory";

export function englishApiConfig(env: Record<string, string | undefined> = process.env) {
  const provider = (env.HINDI_TRANSLATION_PROVIDER ?? "none").trim().toLowerCase();
  return {
    timeoutMs: numberFrom(env.ENGLISH_API_TIMEOUT_MS, 4000),
    retries: Math.min(3, Math.floor(numberFrom(env.ENGLISH_API_RETRIES, 1))),
    // How long a good response is reused before asking the API again.
    cacheHours: numberFrom(env.ENGLISH_API_CACHE_HOURS, 24 * 7),
    dictionary: {
      enabled: env.DICTIONARY_API_ENABLED !== "false",
      baseUrl: (env.DICTIONARY_API_URL || "https://api.dictionaryapi.dev/api/v2/entries/en").replace(/\/+$/, ""),
    },
    datamuse: {
      enabled: env.DATAMUSE_API_ENABLED !== "false",
      baseUrl: (env.DATAMUSE_API_URL || "https://api.datamuse.com").replace(/\/+$/, ""),
      // Datamuse requires a key from 1 February 2027. Its page does not yet say
      // how the key is sent, so the parameter name is configurable too.
      apiKey: env.DATAMUSE_API_KEY?.trim() || "",
      apiKeyParam: env.DATAMUSE_API_KEY_PARAM?.trim() || "key",
      maxResults: Math.min(30, Math.floor(numberFrom(env.DATAMUSE_MAX_RESULTS, 12))),
    },
    translation: {
      // "none" (default): Hindi comes only from the local database.
      // "mymemory": admins get machine suggestions to review (free tier: 5,000
      // characters a day, 50,000 with MYMEMORY_EMAIL set).
      provider: (provider === "mymemory" ? "mymemory" : "none") as TranslationProvider,
      myMemoryUrl: env.MYMEMORY_API_URL || "https://api.mymemory.translated.net/get",
      myMemoryEmail: env.MYMEMORY_EMAIL?.trim() || "",
    },
  };
}

export type EnglishApiConfig = ReturnType<typeof englishApiConfig>;
