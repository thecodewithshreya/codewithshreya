"use client";

import { LoaderCircle, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { DynamicArticleContent } from "@/components/dynamic-article-content";

type AiState = { status: "idle" | "loading" | "done" | "error"; text: string };

// Calls one of the /api/ai routes. A newer call replaces an older one's result.
export function useAiRequest() {
  const [state, setState] = useState<AiState>({ status: "idle", text: "" });
  const latest = useRef(0);

  async function run(url: string, body: unknown) {
    const id = ++latest.current;
    setState({ status: "loading", text: "" });

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = (await response.json().catch(() => ({}))) as { text?: string; error?: string };
      if (id !== latest.current) return null;

      if (!response.ok || !result.text) {
        setState({ status: "error", text: result.error || "The AI tutor could not answer. Please try again." });
        return null;
      }

      setState({ status: "done", text: result.text });
      return result.text;
    } catch {
      if (id === latest.current) {
        setState({ status: "error", text: "Could not reach the AI tutor. Check your connection and try again." });
      }
      return null;
    }
  }

  function reset() {
    latest.current += 1;
    setState({ status: "idle", text: "" });
  }

  return { ...state, run, reset };
}

export function AiMarkdown({ text }: { text: string }) {
  return (
    <div className="article-content ai-answer text-sm">
      <DynamicArticleContent content={text} />
    </div>
  );
}

export function AiAnswerPanel({ status, text }: { status: AiState["status"]; text: string }) {
  if (status === "idle") return null;

  return (
    <div aria-live="polite" className="mt-4 rounded-xl border border-violet-500/30 bg-violet-500/[0.06] p-4">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-violet-400">
        <Sparkles size={14} /> AI tutor
      </p>
      {status === "loading" ? (
        <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
          <LoaderCircle size={15} className="animate-spin" /> Thinking it through…
        </p>
      ) : status === "error" ? (
        <p className="mt-2 text-sm text-rose-400">{text}</p>
      ) : (
        <>
          <div className="mt-2">
            <AiMarkdown text={text} />
          </div>
          <p className="mt-3 text-xs text-gray-500">AI can make mistakes. Check important points against your notes.</p>
        </>
      )}
    </div>
  );
}

export type ExplainPayload = {
  question: string;
  options: string[];
  correct: string;
  chosen: string;
  explanation?: string;
  source?: string;
};

// "Explain with AI" for a quiz, PYQ or daily question that has been answered.
export function ExplainWithAi({ payload, wrong }: { payload: ExplainPayload; wrong: boolean }) {
  const ai = useAiRequest();

  return (
    <div>
      {ai.status === "idle" || ai.status === "error" ? (
        <button
          type="button"
          onClick={() => void ai.run("/api/ai/explain", payload)}
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-violet-500/40 px-3 py-1.5 text-xs font-semibold text-violet-400 transition hover:bg-violet-500/10"
        >
          <Sparkles size={14} />
          {wrong ? "Why was I wrong? Ask the AI tutor" : "Explain step by step with AI"}
        </button>
      ) : null}
      <AiAnswerPanel status={ai.status} text={ai.text} />
    </div>
  );
}
