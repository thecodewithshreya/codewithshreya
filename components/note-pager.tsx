import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TitleText } from "@/components/title-text";
import type { NotePosition } from "@/lib/notes";
import { shortTitle } from "@/lib/title";

// Previous and next note in the same subject, shown at the end of a note.
export function NotePager({ position }: { position: NotePosition }) {
  const { previous, next } = position;
  if (!previous && !next) return null;

  return (
    <nav aria-label="More notes in this subject" className="mt-12 grid gap-4 sm:grid-cols-2">
      {previous ? (
        <Link href={`/blog/${previous.slug}`} className="card card-hover p-5">
          <span className="flex items-center gap-1.5 text-sm text-gray-500">
            <ArrowLeft size={15} aria-hidden /> Previous
          </span>
          <span className="mt-1 block font-semibold text-white">
            <TitleText title={shortTitle(previous.title)} />
          </span>
        </Link>
      ) : null}
      {next ? (
        <Link href={`/blog/${next.slug}`} className="card card-hover p-5 sm:col-start-2 sm:text-right">
          <span className="flex items-center gap-1.5 text-sm text-gray-500 sm:justify-end">
            Next <ArrowRight size={15} aria-hidden />
          </span>
          <span className="mt-1 block font-semibold text-white">
            <TitleText title={shortTitle(next.title)} />
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
