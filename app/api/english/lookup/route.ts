import { NextResponse } from "next/server";
import { badRequest } from "@/lib/english/api";
import { findEntryByHeadword } from "@/lib/english/content";
import { DatamuseApiService } from "@/lib/english/services/datamuse-api";
import { DictionaryApiService } from "@/lib/english/services/dictionary-api";
import { HindiTranslationService } from "@/lib/english/services/hindi-translation";
import { checkRateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const wordPattern = /^[A-Za-z][A-Za-z' -]{0,48}$/;

// GET /api/english/lookup?word=abandon
// English details from the Free Dictionary API and Datamuse (cached, with the
// last good copy used when they are down), Hindi only from the local database.
export async function GET(request: Request) {
  const word = (new URL(request.url).searchParams.get("word") ?? "").trim();
  if (!wordPattern.test(word)) return badRequest("Enter a single English word or phrase (letters only).");

  const limited = await checkRateLimit(request, "englishLookup");
  if (limited) return limited;

  const [local, dictionary, datamuse] = await Promise.all([
    findEntryByHeadword(word),
    new DictionaryApiService().lookup(word),
    new DatamuseApiService().all(word),
  ]);

  return NextResponse.json({
    word,
    local,
    hindi: new HindiTranslationService().fromEntry(local),
    dictionary,
    datamuse,
  });
}
