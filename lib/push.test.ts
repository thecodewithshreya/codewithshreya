import { describe, expect, it } from "vitest";
import { getDailyQuestion } from "@/lib/daily-question";
import { dailyReminderPayload, parseSubscription } from "@/lib/push";

describe("parseSubscription", () => {
  const valid = { endpoint: "https://fcm.googleapis.com/fcm/send/abc", keys: { p256dh: "key", auth: "secret" } };

  it("accepts a browser PushSubscription JSON", () => {
    expect(parseSubscription(valid)).toEqual({ endpoint: valid.endpoint, p256dh: "key", auth: "secret" });
  });

  it("rejects non-https endpoints, missing keys and oversized values", () => {
    expect(parseSubscription({ ...valid, endpoint: "http://example.com" })).toBeNull();
    expect(parseSubscription({ endpoint: valid.endpoint })).toBeNull();
    expect(parseSubscription({ ...valid, keys: { p256dh: "x".repeat(201), auth: "a" } })).toBeNull();
    expect(parseSubscription("nope")).toBeNull();
  });
});

describe("dailyReminderPayload", () => {
  it("previews today's question and links to it", () => {
    const now = new Date("2026-12-09T02:30:00Z");
    const payload = dailyReminderPayload(now);
    const question = getDailyQuestion(now);

    expect(payload.url).toBe("/#daily-question-title");
    expect(payload.tag).toBe(`daily-question-${question?.date}`);
    expect(payload.body.length).toBeLessThanOrEqual(110);
    expect(question?.question.startsWith(payload.body.replace(/…$/, ""))).toBe(true);
  });
});
