import type { Prisma } from "@/app/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";

// Shared HTTP plumbing for the external API services: timeouts, retries with
// backoff, and a two-level cache (memory, then the english_api_cache table).
// When an API fails, the last good copy is served even if it has expired.

export type ApiSource = "live" | "cache" | "stale-cache";

export type ApiResult<T> =
  | { status: "ok"; data: T; source: ApiSource }
  | { status: "not_found"; source: ApiSource }
  | { status: "unavailable"; reason: string }
  | { status: "disabled" };

export class HttpError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

type FetchPolicy = { timeoutMs: number; retries: number; fetchImpl?: typeof fetch };

const retryable = (status: number) => status === 429 || status >= 500;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// GET a JSON body. 404 returns { notFound: true }; other failures throw after
// the retries are used up.
export async function getJson(url: string, policy: FetchPolicy): Promise<{ notFound: true } | { notFound: false; body: unknown }> {
  const fetchImpl = policy.fetchImpl ?? fetch;
  let lastError: unknown;

  for (let attempt = 0; attempt <= policy.retries; attempt += 1) {
    if (attempt > 0) await sleep(300 * 2 ** (attempt - 1));
    try {
      const response = await fetchImpl(url, {
        headers: { Accept: "application/json", "User-Agent": "CodeWithShreya-English/1.0" },
        signal: AbortSignal.timeout(policy.timeoutMs),
        cache: "no-store",
      });
      if (response.status === 404) return { notFound: true };
      if (!response.ok) {
        lastError = new HttpError(response.status, `HTTP ${response.status}`);
        if (retryable(response.status)) continue;
        throw lastError;
      }
      return { notFound: false, body: await response.json() };
    } catch (error) {
      if (error instanceof HttpError && !retryable(error.status)) throw error;
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Request failed");
}

type CacheValue = { notFound: boolean; data: unknown };
type MemoryItem = { value: CacheValue; expiresAt: number };

const memory = new Map<string, MemoryItem>();
const maxMemoryItems = 500;

function remember(key: string, value: CacheValue, expiresAt: number) {
  if (memory.size >= maxMemoryItems) memory.delete(memory.keys().next().value as string);
  memory.set(key, { value, expiresAt });
}

async function readStored(key: string) {
  if (!process.env.DATABASE_URL) return null;
  try {
    return await getPrisma().englishApiCache.findUnique({ where: { key } });
  } catch {
    return null;
  }
}

async function writeStored(key: string, provider: string, value: CacheValue, expiresAt: Date) {
  if (!process.env.DATABASE_URL) return;
  try {
    const payload = value as unknown as Prisma.InputJsonValue;
    await getPrisma().englishApiCache.upsert({
      where: { key },
      create: { key, provider, payload, expiresAt },
      update: { payload, expiresAt, fetchedAt: new Date() },
    });
  } catch (error) {
    console.error("English API cache write failed", error);
  }
}

export function clearMemoryCache() {
  memory.clear();
}

// Returns a cached response if fresh; otherwise calls `load` and caches the
// result. If `load` fails, falls back to an expired copy.
export async function cached<T>(
  provider: string,
  key: string,
  ttlHours: number,
  load: () => Promise<{ notFound: true } | { notFound: false; data: T }>,
): Promise<ApiResult<T>> {
  const cacheKey = `${provider}:${key}`.slice(0, 300);
  const now = Date.now();
  const toResult = (value: CacheValue, source: ApiSource): ApiResult<T> =>
    value.notFound ? { status: "not_found", source } : { status: "ok", data: value.data as T, source };

  const hot = memory.get(cacheKey);
  if (hot && hot.expiresAt > now) return toResult(hot.value, "cache");

  const stored = await readStored(cacheKey);
  if (stored && stored.expiresAt.getTime() > now) {
    const value = stored.payload as unknown as CacheValue;
    remember(cacheKey, value, stored.expiresAt.getTime());
    return toResult(value, "cache");
  }

  try {
    const loaded = await load();
    const value: CacheValue = loaded.notFound ? { notFound: true, data: null } : { notFound: false, data: loaded.data };
    // Remember "not found" for a shorter time, in case the API adds the word.
    const expiresAt = now + (loaded.notFound ? Math.min(ttlHours, 24) : ttlHours) * 60 * 60 * 1000;
    remember(cacheKey, value, expiresAt);
    await writeStored(cacheKey, provider, value, new Date(expiresAt));
    return toResult(value, "live");
  } catch (error) {
    const stale = hot?.value ?? (stored?.payload as unknown as CacheValue | undefined);
    if (stale) return toResult(stale, "stale-cache");
    const reason = error instanceof Error && error.name === "TimeoutError" ? "timeout" : error instanceof Error ? error.message : "error";
    console.error(`English API ${provider} unavailable`, reason);
    return { status: "unavailable", reason };
  }
}
