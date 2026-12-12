"use client";

import { Bell, BellOff, Download, LoaderCircle, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";

// Installable app support: service worker registration, the install button and
// daily question reminders. The service worker is only used in production
// builds, because it caches /_next/static files that change constantly in dev.

const swEnabled = process.env.NODE_ENV === "production";
const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!swEnabled || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch((error) => console.error("Service worker failed", error));
  }, []);

  return null;
}

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function InstallAppButton({ className = "" }: { className?: string }) {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    function capture(event: Event) {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    }
    const installed = () => setPrompt(null);

    window.addEventListener("beforeinstallprompt", capture);
    window.addEventListener("appinstalled", installed);
    return () => {
      window.removeEventListener("beforeinstallprompt", capture);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);

  if (!prompt) return null;

  return (
    <button
      type="button"
      onClick={async () => {
        await prompt.prompt();
        await prompt.userChoice;
        setPrompt(null);
      }}
      className={`inline-flex items-center gap-2 rounded-lg border border-violet-500/40 px-3 py-1.5 text-sm font-semibold text-violet-400 transition hover:bg-violet-500/10 ${className}`}
    >
      <Download size={15} /> Install the app
    </button>
  );
}

export function OfflineRetry() {
  return (
    <button type="button" className="button-primary mt-6" onClick={() => window.location.reload()}>
      <RotateCw size={16} /> Try again
    </button>
  );
}

function keyToBytes(base64: string) {
  const padded = (base64 + "=".repeat((4 - (base64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
}

type ReminderState = "unsupported" | "off" | "on" | "blocked" | "working";

export function DailyReminderToggle() {
  const [state, setState] = useState<ReminderState>("unsupported");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!swEnabled || !vapidPublicKey || !("serviceWorker" in navigator) || !("PushManager" in window)) return;
    if (Notification.permission === "denied") {
      setState("blocked");
      return;
    }

    navigator.serviceWorker
      .getRegistration()
      .then((registration) => registration?.pushManager.getSubscription())
      .then((subscription) => setState(subscription ? "on" : "off"))
      .catch(() => setState("off"));
  }, []);

  async function turnOn() {
    setState("working");
    setError("");

    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setState(permission === "denied" ? "blocked" : "off");
        return;
      }

      const registration = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;
      const subscription =
        (await registration.pushManager.getSubscription()) ??
        (await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToBytes(vapidPublicKey) }));

      const response = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscription.toJSON()),
      });
      if (!response.ok) {
        const result = (await response.json().catch(() => ({}))) as { error?: string };
        await subscription.unsubscribe();
        throw new Error(result.error || "Could not turn on reminders.");
      }

      setState("on");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not turn on reminders.");
      setState("off");
    }
  }

  async function turnOff() {
    setState("working");
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      const subscription = await registration?.pushManager.getSubscription();
      if (subscription) {
        await fetch("/api/push/subscribe", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        });
        await subscription.unsubscribe();
      }
    } finally {
      setState("off");
    }
  }

  if (state === "unsupported") return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      {state === "blocked" ? (
        <p className="text-gray-500">Notifications are blocked for this site. Allow them in your browser settings to get a daily reminder.</p>
      ) : state === "on" ? (
        <>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Bell size={15} /> Daily reminder is on (8 AM IST)
          </span>
          <button type="button" onClick={() => void turnOff()} className="text-xs text-gray-500 underline hover:text-rose-400">
            Turn off
          </button>
        </>
      ) : (
        <button
          type="button"
          disabled={state === "working"}
          onClick={() => void turnOn()}
          className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-gray-300 transition hover:border-violet-400 disabled:opacity-60"
        >
          {state === "working" ? <LoaderCircle size={14} className="animate-spin" /> : <BellOff size={14} />}
          Remind me every morning
        </button>
      )}
      {error ? <p className="w-full text-xs text-rose-400">{error}</p> : null}
    </div>
  );
}
