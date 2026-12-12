import { sendNotification, setVapidDetails, type PushSubscription as WebPushSubscription } from "web-push";
import { getDailyQuestion } from "@/lib/daily-question";
import { getPrisma } from "@/lib/prisma";

// Daily question reminders over Web Push. Needs a VAPID key pair
// (npx web-push generate-vapid-keys) and the database.

export function isPushConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}

let configured = false;

function configure() {
  if (configured) return;
  setVapidDetails(
    process.env.VAPID_SUBJECT || "https://codewithshreya.com/contact",
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!,
  );
  configured = true;
}

export type SubscriptionInput = { endpoint: string; p256dh: string; auth: string };

// Accepts the JSON form of a browser PushSubscription.
export function parseSubscription(payload: unknown): SubscriptionInput | null {
  if (!payload || typeof payload !== "object") return null;
  const { endpoint, keys } = payload as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } };

  if (
    typeof endpoint !== "string" ||
    endpoint.length > 1000 ||
    !endpoint.startsWith("https://") ||
    typeof keys?.p256dh !== "string" ||
    keys.p256dh.length > 200 ||
    typeof keys.auth !== "string" ||
    keys.auth.length > 100
  ) {
    return null;
  }

  return { endpoint, p256dh: keys.p256dh, auth: keys.auth };
}

export function dailyReminderPayload(now = new Date()) {
  const question = getDailyQuestion(now);
  const preview = question?.question ?? "";

  return {
    title: "Question of the day",
    body: preview.length > 110 ? `${preview.slice(0, 107)}…` : preview || "Today's question is ready.",
    url: "/#daily-question-title",
    tag: `daily-question-${question?.date ?? "today"}`,
  };
}

// Sends today's reminder to every subscriber and forgets browsers that have
// unsubscribed (the push service answers 404 or 410 for those).
export async function sendDailyReminders(now = new Date()) {
  configure();
  const prisma = getPrisma();
  const payload = JSON.stringify(dailyReminderPayload(now));
  const subscriptions = await prisma.pushSubscription.findMany();
  let sent = 0;
  const expired: string[] = [];

  for (let index = 0; index < subscriptions.length; index += 50) {
    const batch = subscriptions.slice(index, index + 50);
    await Promise.all(
      batch.map(async (subscription) => {
        const target: WebPushSubscription = {
          endpoint: subscription.endpoint,
          keys: { p256dh: subscription.p256dh, auth: subscription.auth },
        };

        try {
          await sendNotification(target, payload, { TTL: 12 * 60 * 60 });
          sent += 1;
        } catch (error) {
          const status = (error as { statusCode?: number }).statusCode;
          if (status === 404 || status === 410) expired.push(subscription.id);
          else console.error("Push failed", status, error);
        }
      }),
    );
  }

  if (expired.length) await prisma.pushSubscription.deleteMany({ where: { id: { in: expired } } });
  await prisma.pushSubscription.updateMany({
    where: { id: { notIn: expired } },
    data: { lastSentAt: now },
  });

  return { total: subscriptions.length, sent, removed: expired.length };
}
