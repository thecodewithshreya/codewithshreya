import { beforeEach, describe, expect, it, vi } from "vitest";
import { englishApiConfig } from "@/lib/english/services/config";
import { DatamuseApiService, normalizeDatamuse } from "@/lib/english/services/datamuse-api";
import { DiagramGeneratorService, label } from "@/lib/english/services/diagram-generator";
import { DictionaryApiService, normalizeDictionary } from "@/lib/english/services/dictionary-api";
import { HindiTranslationService, normalizeMyMemory } from "@/lib/english/services/hindi-translation";
import { clearMemoryCache } from "@/lib/english/services/http";
import type { VocabEntry } from "@/lib/english/types";

// No database in tests: the cache is memory-only.
vi.stubEnv("DATABASE_URL", "");

const brave: VocabEntry = {
  id: "x",
  kind: "word",
  headword: "Brave",
  hindi: "बहादुर",
  transliteration: "ब्रेव",
  definition: "Ready to face danger",
  example: "The brave girl saved the dog.",
  exampleHindi: "बहादुर लड़की ने कुत्ते को बचाया।",
  literal: "",
  partOfSpeech: "adjective",
  difficulty: "easy",
  variants: [],
  synonyms: ["Courageous", "Fearless", "Bold"],
  antonyms: ["Cowardly"],
  categories: [],
};

const config = { ...englishApiConfig({}), retries: 0, timeoutMs: 1000 };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

beforeEach(() => clearMemoryCache());

describe("DiagramGeneratorService", () => {
  it("draws the central word with its synonyms and an antonym", () => {
    const diagram = DiagramGeneratorService.synonyms(brave)!;
    expect(diagram.code).toContain('A["Brave - बहादुर"]:::main');
    expect(diagram.code).toContain('S0["Courageous"]');
    expect(diagram.code).toContain('X0["Antonym: Cowardly"]');
  });

  it("draws idioms as literal → actual → example", () => {
    const code = DiagramGeneratorService.idiom({
      ...brave,
      kind: "idiom",
      headword: "Break the ice",
      hindi: "झिझक तोड़ना",
      literal: "बर्फ़ तोड़ना",
      definition: "Start a conversation",
      example: 'She said "hi" to break the ice',
    }).code;
    expect(code).toContain('L["Literal: बर्फ़ तोड़ना"]');
    expect(code).toContain("M --> E");
    expect(code).toContain("#quot;hi#quot;");
  });

  it("escapes label text", () => {
    expect(label('a "b" <c> #1')).toBe("a #quot;b#quot; #lt;c#gt; #35;1");
  });

  it("groups words that share meanings", () => {
    const groups = DiagramGeneratorService.groupBySimilarMeaning([
      { ...brave, id: "1", headword: "Calm", synonyms: ["Peaceful", "Still"] },
      { ...brave, id: "2", headword: "Tranquil", synonyms: ["Calm", "Quiet"] },
      { ...brave, id: "3", headword: "Serene", synonyms: ["Peaceful"] },
      { ...brave, id: "4", headword: "Huge", synonyms: ["Vast"] },
    ]);
    expect(groups).toHaveLength(1);
    expect(groups[0].entries.map((entry) => entry.headword).sort()).toEqual(["Calm", "Serene", "Tranquil"]);
    expect(DiagramGeneratorService.groupsMindmap([brave])).toBeNull();
  });
});

describe("DictionaryApiService", () => {
  const body = [
    {
      word: "brave",
      phonetics: [{ text: "/bɹeɪv/" }, { text: "/bɹeɪv/", audio: "//ssl.gstatic.com/brave.mp3" }],
      meanings: [
        { partOfSpeech: "adjective", definitions: [{ definition: "Strong in the face of fear.", example: "a brave soldier", synonyms: ["bold"], antonyms: [] }], synonyms: ["courageous"], antonyms: ["cowardly"] },
      ],
      sourceUrls: ["https://en.wiktionary.org/wiki/brave"],
      license: { name: "CC BY-SA 3.0" },
    },
  ];

  it("normalises the response", () => {
    expect(normalizeDictionary(body)).toEqual({
      word: "brave",
      phonetic: "/bɹeɪv/",
      audio: "https://ssl.gstatic.com/brave.mp3",
      meanings: [{ partOfSpeech: "adjective", definitions: [{ definition: "Strong in the face of fear.", example: "a brave soldier" }], synonyms: ["bold", "courageous"], antonyms: ["cowardly"] }],
      sourceUrl: "https://en.wiktionary.org/wiki/brave",
      license: "CC BY-SA 3.0",
    });
    expect(normalizeDictionary({ title: "No Definitions Found" })).toBeNull();
  });

  it("caches results and reports unknown words", async () => {
    const fetchMock = vi.fn(async (url: string) => (url.endsWith("/brave") ? json(body) : json({ title: "No Definitions Found" }, 404)));
    const service = new DictionaryApiService(config, fetchMock as unknown as typeof fetch);
    expect(await service.lookup("Brave")).toMatchObject({ status: "ok", source: "live" });
    expect(await service.lookup("brave")).toMatchObject({ status: "ok", source: "cache" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(await service.lookup("zzzz")).toMatchObject({ status: "not_found" });
  });

  it("reports the API as unavailable when it fails and nothing is cached", async () => {
    const service = new DictionaryApiService(config, (async () => json({}, 500)) as unknown as typeof fetch);
    expect(await service.lookup("brave")).toMatchObject({ status: "unavailable" });
  });

  it("serves the last good copy when the API fails after the cache expires", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      let failing = false;
      const fetchMock = vi.fn(async () => (failing ? json({}, 503) : json(body)));
      const service = new DictionaryApiService({ ...config, cacheHours: 1 }, fetchMock as unknown as typeof fetch);
      expect(await service.lookup("brave")).toMatchObject({ status: "ok", source: "live" });
      vi.setSystemTime(Date.now() + 2 * 60 * 60 * 1000);
      failing = true;
      expect(await service.lookup("brave")).toMatchObject({ status: "ok", source: "stale-cache" });
      expect(fetchMock).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("can be turned off", async () => {
    const service = new DictionaryApiService(englishApiConfig({ DICTIONARY_API_ENABLED: "false" }));
    expect(await service.lookup("brave")).toEqual({ status: "disabled" });
  });
});

describe("DatamuseApiService", () => {
  it("normalises words, dropping the query word and duplicates", () => {
    expect(normalizeDatamuse([{ word: "bold", score: 9 }, { word: "Brave" }, { word: "bold" }, { word: "daring" }], "brave", 5)).toEqual(["bold", "daring"]);
  });

  it("adds the API key only when configured", () => {
    expect(new DatamuseApiService(config).url("synonyms", "brave")).toBe("https://api.datamuse.com/words?rel_syn=brave&max=12");
    const keyed = englishApiConfig({ DATAMUSE_API_KEY: "abc", DATAMUSE_API_KEY_PARAM: "apikey" });
    expect(new DatamuseApiService(keyed).url("antonyms", "brave")).toContain("rel_ant=brave&max=12&apikey=abc");
  });

  it("fetches all three relations", async () => {
    const fetchMock = vi.fn(async () => json([{ word: "bold" }]));
    const result = await new DatamuseApiService(config, fetchMock as unknown as typeof fetch).all("brave");
    expect(result.synonyms).toMatchObject({ status: "ok", data: ["bold"] });
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});

describe("HindiTranslationService", () => {
  it("is off by default and never invents Hindi", async () => {
    const service = new HindiTranslationService(config);
    expect(service.suggestionsEnabled).toBe(false);
    expect(await service.suggest("brave")).toEqual({ status: "disabled" });
    expect(service.fromEntry(null)).toBeNull();
    expect(service.fromEntry(brave)).toEqual({ hindi: "बहादुर", transliteration: "ब्रेव", exampleHindi: "बहादुर लड़की ने कुत्ते को बचाया।", literal: "" });
  });

  it("reads MyMemory responses and rejects quota warnings", () => {
    expect(normalizeMyMemory({ responseStatus: 200, responseData: { translatedText: "बहादुर" } })).toBe("बहादुर");
    expect(normalizeMyMemory({ responseStatus: 200, responseData: { translatedText: "MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS" } })).toBeNull();
    expect(normalizeMyMemory({ responseStatus: 403, responseData: { translatedText: "x" } })).toBeNull();
  });

  it("calls MyMemory when enabled", async () => {
    const enabled = { ...config, translation: { ...config.translation, provider: "mymemory" as const } };
    const fetchMock = vi.fn(async () => json({ responseStatus: 200, responseData: { translatedText: "बहादुर" } }));
    const result = await new HindiTranslationService(enabled, fetchMock as unknown as typeof fetch).suggest("brave");
    expect(result).toMatchObject({ status: "ok", data: { text: "बहादुर", provider: "mymemory" } });
    expect(String(fetchMock.mock.calls[0])).toContain("langpair=en%7Chi");
  });
});
