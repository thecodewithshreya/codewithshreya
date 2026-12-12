import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { upsertEntry } from "@/lib/english/admin";
import { badRequest } from "@/lib/english/api";
import { readVocabularyCsv } from "@/lib/english/csv";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

const maxCsvBytes = 2_000_000;

// POST { csv: string, dryRun?: boolean }
// dryRun checks every row and reports which would be created or updated.
export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  if (typeof body?.csv !== "string" || !body.csv.trim()) return badRequest("Paste or upload a CSV file.");
  if (body.csv.length > maxCsvBytes) return badRequest("The CSV is too large (2 MB at most). Split it into smaller files.");

  const { entries, errors } = readVocabularyCsv(body.csv);
  if (entries.length === 0) return NextResponse.json({ created: 0, updated: 0, errors, dryRun: Boolean(body.dryRun) });

  try {
    const prisma = getPrisma();
    if (body.dryRun) {
      const existing = await prisma.englishEntry.findMany({
        where: { OR: entries.map(({ value }) => ({ kind: value.kind, headword: value.headword })) },
        select: { kind: true, headword: true },
      });
      const known = new Set(existing.map((row) => `${row.kind}:${row.headword}`));
      const updated = entries.filter(({ value }) => known.has(`${value.kind}:${value.headword}`)).length;
      return NextResponse.json({
        dryRun: true,
        created: entries.length - updated,
        updated,
        errors,
        preview: entries.slice(0, 20).map(({ row, value }) => ({ row, ...value })),
      });
    }

    let created = 0;
    let updated = 0;
    const failed: { row: number; message: string }[] = [];
    for (const { row, value } of entries) {
      try {
        const saved = await upsertEntry(value);
        if (saved.created) created += 1;
        else updated += 1;
      } catch (error) {
        console.error("CSV row import failed", row, error);
        failed.push({ row, message: "Could not save this row." });
      }
    }
    return NextResponse.json({ dryRun: false, created, updated, errors: [...errors, ...failed] });
  } catch (error) {
    console.error("CSV import failed", error);
    return NextResponse.json({ error: "The database is unavailable." }, { status: 503 });
  }
}
