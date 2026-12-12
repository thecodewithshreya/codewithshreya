import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { isPushConfigured, parseSubscription } from "@/lib/push";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function readBody(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (!isPushConfigured()) {
    return NextResponse.json({ error: "Reminders are not set up on this site yet." }, { status: 503 });
  }

  const subscription = parseSubscription(await readBody(request));
  if (!subscription) return NextResponse.json({ error: "Invalid subscription." }, { status: 400 });

  const limited = await checkRateLimit(request, "pushSubscribe");
  if (limited) return limited;

  try {
    await getPrisma().pushSubscription.upsert({
      where: { endpoint: subscription.endpoint },
      create: subscription,
      update: { p256dh: subscription.p256dh, auth: subscription.auth },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Could not save push subscription", error);
    return NextResponse.json({ error: "Reminders are unavailable right now." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const body = (await readBody(request)) as { endpoint?: unknown } | null;
  if (typeof body?.endpoint !== "string" || body.endpoint.length > 1000) {
    return NextResponse.json({ error: "Invalid subscription." }, { status: 400 });
  }

  try {
    await getPrisma().pushSubscription.deleteMany({ where: { endpoint: body.endpoint } });
  } catch (error) {
    console.error("Could not delete push subscription", error);
  }
  return NextResponse.json({ ok: true });
}
