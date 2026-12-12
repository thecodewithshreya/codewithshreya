import { NextResponse } from "next/server";
import { badRequest, ensureLearner, hasDatabase, learnerIdFrom, unavailable } from "@/lib/english/api";
import { getPrisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// Bookmarks are also kept in the browser, so the page still works when this
// API is unavailable. Here they are saved per anonymous learner.

export async function GET(request: Request) {
  const learnerId = learnerIdFrom(request);
  if (!learnerId) return badRequest("Missing or invalid learner id.");
  if (!hasDatabase()) return unavailable();
  try {
    const rows = await getPrisma().englishBookmark.findMany({
      where: { learnerId },
      select: { entryId: true },
      orderBy: { createdAt: "desc" },
      take: 1000,
    });
    return NextResponse.json({ ids: rows.map((row) => row.entryId) });
  } catch (error) {
    console.error("Bookmarks read failed", error);
    return unavailable();
  }
}

async function entryIdFrom(request: Request) {
  const fromQuery = new URL(request.url).searchParams.get("entryId");
  if (fromQuery) return fromQuery;
  const body = await request.json().catch(() => null);
  return typeof body?.entryId === "string" ? body.entryId : "";
}

async function change(request: Request, add: boolean) {
  const learnerId = learnerIdFrom(request);
  if (!learnerId) return badRequest("Missing or invalid learner id.");
  const entryId = (await entryIdFrom(request)).trim();
  if (!/^[\w-]{1,60}$/.test(entryId)) return badRequest("Invalid entry id.");
  if (!hasDatabase()) return unavailable();

  const limited = await checkRateLimit(request, "englishWrite");
  if (limited) return limited;

  try {
    const prisma = await ensureLearner(learnerId);
    if (add) {
      const exists = await prisma.englishEntry.count({ where: { id: entryId } });
      // Starter entries that are not in the database yet stay browser-only.
      if (!exists) return NextResponse.json({ saved: false, reason: "not-in-database" });
      await prisma.englishBookmark.upsert({
        where: { learnerId_entryId: { learnerId, entryId } },
        create: { learnerId, entryId },
        update: {},
      });
    } else {
      await prisma.englishBookmark.deleteMany({ where: { learnerId, entryId } });
    }
    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("Bookmark change failed", error);
    return unavailable();
  }
}

export function POST(request: Request) {
  return change(request, true);
}

export function DELETE(request: Request) {
  return change(request, false);
}
