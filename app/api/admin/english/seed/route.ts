import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { loadStarterSet } from "@/lib/english/admin";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

// POST: loads (or refreshes) the original starter set into the database.
export async function POST() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    return NextResponse.json(await loadStarterSet());
  } catch (error) {
    console.error("Starter set load failed", error);
    return NextResponse.json({ error: "The database is unavailable. Run npm run db:deploy first." }, { status: 503 });
  }
}
