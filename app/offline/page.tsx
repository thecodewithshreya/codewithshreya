import type { Metadata } from "next";
import { WifiOff } from "lucide-react";
import { OfflineRetry } from "@/components/pwa";

export const metadata: Metadata = {
  title: "You're offline",
  robots: { index: false },
};

// Cached by the service worker and shown when a page you have not opened before
// is requested without a connection.
export default function OfflinePage() {
  return (
    <section className="container-page py-20">
      <div className="card mx-auto max-w-lg p-8 text-center">
        <WifiOff size={36} className="mx-auto text-amber-400" />
        <h1 className="mt-4 text-2xl font-black">You&apos;re offline</h1>
        <p className="mt-3 text-gray-400">
          This page hasn&apos;t been saved on your device yet. Pages you opened before still work offline, so go back
          or try again when you&apos;re connected.
        </p>
        <OfflineRetry />
      </div>
    </section>
  );
}
