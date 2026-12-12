import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { isPushConfigured, sendDailyReminders } from "@/lib/push";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

// Called by the Vercel cron job in vercel.json, which sends
// "Authorization: Bearer $CRON_SECRET".
function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;

  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!isPushConfigured()) return NextResponse.json({ error: "Push is not configured." }, { status: 503 });

  try {
    return NextResponse.json(await sendDailyReminders());
  } catch (error) {
    console.error("Daily reminders failed", error);
    return NextResponse.json({ error: "Daily reminders failed." }, { status: 500 });
  }
}
