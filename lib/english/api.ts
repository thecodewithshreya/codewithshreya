import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { isDifficulty, isEntryKind, type EntryFilter } from "@/lib/english/types";

// Helpers shared by the English API routes.

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Learners have no account: the browser makes a random UUID and sends it in the
// x-learner-id header. It only links a browser's own attempts and bookmarks.
export function learnerIdFrom(request: Request) {
  const id = request.headers.get("x-learner-id")?.trim() ?? "";
  return uuidPattern.test(id) ? id.toLowerCase() : null;
}

export function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export function unavailable(message = "Progress tracking is unavailable right now.") {
  return NextResponse.json({ error: message, unavailable: true }, { status: 503 });
}

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export async function ensureLearner(id: string) {
  const prisma = getPrisma();
  await prisma.englishLearner.upsert({
    where: { id },
    create: { id },
    update: { lastSeenAt: new Date() },
  });
  return prisma;
}

export function intParam(value: string | null, fallback: number, min: number, max: number) {
  const parsed = Number.parseInt(value ?? "", 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

// Entry filters from query parameters (GET forms and API calls share them).
export function filterFromParams(params: URLSearchParams | Record<string, string | string[] | undefined>): EntryFilter {
  const get = (name: string) => {
    if (params instanceof URLSearchParams) return params.get(name) ?? "";
    const value = params[name];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  const kind = get("kind");
  const has = get("has");
  const difficulty = get("difficulty");
  const category = get("category").toLowerCase();
  return {
    kind: isEntryKind(kind) ? kind : undefined,
    has: has === "synonyms" || has === "antonyms" ? has : undefined,
    q: get("q").trim().slice(0, 80) || undefined,
    difficulty: isDifficulty(difficulty) ? difficulty : undefined,
    category: /^[a-z0-9-]{1,40}$/.test(category) ? category : undefined,
    page: intParam(get("page") || null, 1, 1, 10000),
    pageSize: intParam(get("pageSize") || null, 24, 1, 100),
  };
}
