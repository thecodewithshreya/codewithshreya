import { NextResponse } from "next/server";
import type { Prisma } from "@/app/generated/prisma/client";
import { requireAdmin } from "@/lib/admin-auth";
import { DuplicateEntryError, updateEntry, upsertEntry } from "@/lib/english/admin";
import { badRequest, filterFromParams } from "@/lib/english/api";
import { clampPage, toVocabEntry } from "@/lib/english/content";
import { validateEntry } from "@/lib/english/validate";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const include = {
  relations: { select: { type: true, text: true } },
  categories: { select: { category: { select: { slug: true } } } },
} satisfies Prisma.EnglishEntryInclude;

function dbError(error: unknown) {
  if (error instanceof DuplicateEntryError) return NextResponse.json({ error: error.message }, { status: 409 });
  console.error("Admin English entries failed", error);
  return NextResponse.json({ error: "The database is unavailable. Check DATABASE_URL and run npm run db:deploy." }, { status: 503 });
}

// GET: paginated list including unpublished entries.
export async function GET(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const filter = filterFromParams(new URL(request.url).searchParams);
  const { page, pageSize } = clampPage(filter);
  const and: Prisma.EnglishEntryWhereInput[] = [];
  if (filter.kind) and.push({ kind: filter.kind });
  if (filter.difficulty) and.push({ difficulty: filter.difficulty });
  if (filter.category) and.push({ categories: { some: { category: { slug: filter.category } } } });
  if (filter.q) {
    and.push({
      OR: [
        { headword: { contains: filter.q, mode: "insensitive" } },
        { hindi: { contains: filter.q, mode: "insensitive" } },
        { definition: { contains: filter.q, mode: "insensitive" } },
      ],
    });
  }
  // Entries with missing Hindi details, to help admins fill the gaps.
  if (new URL(request.url).searchParams.get("missing") === "hindi") {
    and.push({ OR: [{ transliteration: "" }, { AND: [{ example: { not: "" } }, { exampleHindi: "" }] }] });
  }

  try {
    const prisma = getPrisma();
    const where = { AND: and };
    const [rows, total] = await Promise.all([
      prisma.englishEntry.findMany({ where, include, orderBy: { updatedAt: "desc" }, skip: (page - 1) * pageSize, take: pageSize }),
      prisma.englishEntry.count({ where }),
    ]);
    return NextResponse.json({
      entries: rows.map((row) => ({ ...toVocabEntry(row), published: row.published })),
      total,
      page,
      pageSize,
      pageCount: Math.max(1, Math.ceil(total / pageSize)),
    });
  } catch (error) {
    return dbError(error);
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return badRequest("Expected a JSON object.");
  const result = validateEntry(body);
  if (!result.ok) return badRequest(result.error);
  try {
    const saved = await upsertEntry(result.value, { published: body.published !== false });
    return NextResponse.json(saved, { status: saved.created ? 201 : 200 });
  } catch (error) {
    return dbError(error);
  }
}

export async function PUT(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || typeof body.id !== "string") return badRequest("Expected an entry with an id.");
  const result = validateEntry(body);
  if (!result.ok) return badRequest(result.error);
  try {
    return NextResponse.json(await updateEntry(body.id, result.value, body.published !== false));
  } catch (error) {
    return dbError(error);
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^[\w-]{1,60}$/.test(id)) return badRequest("Invalid id.");
  try {
    await getPrisma().englishEntry.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    return dbError(error);
  }
}
