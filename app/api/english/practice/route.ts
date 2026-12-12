import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import { badRequest, filterFromParams, intParam } from "@/lib/english/api";
import { getEntriesByIds, getEntryPool, getWrittenQuestions } from "@/lib/english/content";
import {
  buildMatch,
  buildQuestions,
  dailyChallenge,
  dailyTopics,
  hashSeed,
  seededRng,
  shuffle,
  topicsForKind,
  writtenToMcq,
} from "@/lib/english/practice";
import { indiaDate } from "@/lib/english/progress";
import { isPracticeTopic, type PracticeQuestion, type PracticeTopic } from "@/lib/english/types";

export const dynamic = "force-dynamic";

const modes = ["practice", "daily", "mock", "revision", "match"] as const;
type Mode = (typeof modes)[number];

// GET /api/english/practice
//   mode     practice (default) | daily | mock | revision | match
//   topic    comma list of practice topics, or "mixed"
//   count    5-50 (mock: up to 100)
//   ids      entry ids to ask about (revision, bookmarks)
//   difficulty, category, kind   filters on the entries used
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const modeParam = params.get("mode") ?? "practice";
  if (!(modes as readonly string[]).includes(modeParam)) return badRequest(`mode must be one of: ${modes.join(", ")}.`);
  const mode = modeParam as Mode;

  const topicParam = params.get("topic") ?? "mixed";
  const requested = topicParam === "mixed" ? dailyTopics : topicParam.split(",").map((topic) => topic.trim());
  if (!requested.every(isPracticeTopic)) return badRequest("Unknown practice topic.");
  const topics = requested as PracticeTopic[];

  const count = intParam(params.get("count"), mode === "mock" ? 25 : 10, 3, mode === "mock" ? 100 : 50);
  const { kind, difficulty, category } = filterFromParams(params);

  if (mode === "daily") {
    // Same questions for everyone today, from the whole published set.
    const day = indiaDate(new Date());
    const { entries, fromStarterSet } = await getEntryPool();
    return NextResponse.json({ day, questions: dailyChallenge(entries, day), fromStarterSet });
  }

  const seed = randomInt(0, 2 ** 31);
  const { entries: pool, fromStarterSet } = await getEntryPool({ kind, difficulty, category });
  const fullPool = kind || difficulty || category ? (await getEntryPool()).entries : pool;

  const ids = (params.get("ids") ?? "").split(",").map((id) => id.trim()).filter(Boolean).slice(0, 200);
  const focus = ids.length ? await getEntriesByIds(ids) : undefined;
  if (mode === "revision" && (!focus || focus.length === 0)) {
    return NextResponse.json({ questions: [], fromStarterSet });
  }

  if (mode === "match") {
    const rounds: PracticeQuestion[] = [];
    let remaining = shuffle(focus ?? pool, seededRng(seed));
    for (let round = 0; round < Math.max(1, Math.floor(count / 5)) && remaining.length >= 3; round += 1) {
      const match = buildMatch(remaining, seed + round);
      if (!match) break;
      rounds.push(match);
      const used = new Set(match.pairs.map((pair) => pair.entryId));
      remaining = remaining.filter((entry) => !used.has(entry.id));
    }
    return NextResponse.json({ questions: rounds, fromStarterSet });
  }

  // For revision, ask about each entry with a topic that suits its kind.
  const revisionTopics = focus ? [...new Set(focus.flatMap((entry) => topicsForKind[entry.kind]))] : topics;
  let questions: PracticeQuestion[] = buildQuestions(fullPool, {
    topics: mode === "revision" || ids.length ? revisionTopics : topics,
    count,
    seed,
    focus: focus ?? pool,
  });

  // Mix in admin-written questions for matching topics (practice and mock only).
  if (!ids.length && mode !== "revision") {
    const written = (await getWrittenQuestions()).filter((row) => topics.includes(row.topic as PracticeTopic) || topicParam === "mixed");
    if (written.length) {
      const rng = seededRng(seed + 1);
      const extra = writtenToMcq(shuffle(written, rng).slice(0, Math.ceil(count / 4)), rng);
      questions = shuffle([...questions.slice(0, count - extra.length), ...extra], rng);
    }
  }

  return NextResponse.json({ questions, fromStarterSet, seed: hashSeed(String(seed)) });
}
