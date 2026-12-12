import Link from "next/link";
import { ui } from "@/lib/english/ui";

export default function WordNotFound() {
  return (
    <div className="card max-w-xl p-6">
      <h1 className={ui.h2}>Word not found</h1>
      <p className={`mt-2 ${ui.body}`}>This word may have been removed or renamed.</p>
      <Link href="/english/vocabulary" className={`${ui.primary} mt-4`}>
        Browse vocabulary
      </Link>
    </div>
  );
}
