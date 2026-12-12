import { NextResponse } from "next/server";
import { filterFromParams } from "@/lib/english/api";
import { getEntriesByIds, getEntryPage } from "@/lib/english/content";

export const dynamic = "force-dynamic";

// GET /api/english/entries?kind=word&has=synonyms&q=&difficulty=&category=&page=&pageSize=
// GET /api/english/entries?ids=a,b,c  (bookmarks and revision lists)
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const ids = params.get("ids");

  if (ids !== null) {
    const list = ids.split(",").map((id) => id.trim()).filter((id) => /^[\w-]{1,60}$/.test(id));
    if (list.length > 200) return NextResponse.json({ error: "At most 200 ids." }, { status: 400 });
    return NextResponse.json({ entries: await getEntriesByIds(list) });
  }

  return NextResponse.json(await getEntryPage(filterFromParams(params)));
}
