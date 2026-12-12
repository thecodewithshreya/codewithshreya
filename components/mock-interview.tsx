"use client";

import { LoaderCircle, RotateCcw, Send, Sparkles, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AiMarkdown } from "@/components/ai-help";
import type { AiMessage } from "@/lib/ai";
import {
  interviewLevels,
  interviewTopics,
  maxInterviewAnswerLength,
  maxInterviewMessages,
  type InterviewLevel,
  type InterviewTopic,
} from "@/lib/ai-prompts";

export function MockInterview() {
  const [topic, setTopic] = useState<InterviewTopic>("dsa");
  const [level, setLevel] = useState<InterviewLevel>("Fresher");
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const started = messages.length > 0;
  const finished = messages.length >= maxInterviewMessages;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function send(history: AiMessage[]) {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/ai/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, level, messages: history }),
      });
      const result = (await response.json().catch(() => ({}))) as { text?: string; error?: string };

      if (!response.ok || !result.text) {
        setError(result.error || "The interviewer could not reply. Please try again.");
        return false;
      }

      setMessages([...history, { role: "assistant", content: result.text }]);
      return true;
    } catch {
      setError("Could not reach the interviewer. Check your connection and try again.");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function submit() {
    const content = answer.trim();
    if (!content || loading) return;

    const history: AiMessage[] = [...messages, { role: "user", content }];
    setMessages(history);
    setAnswer("");
    if (!(await send(history))) {
      // Put the answer back so it is not lost.
      setMessages(messages);
      setAnswer(content);
    }
  }

  function restart() {
    if (messages.length > 2 && !window.confirm("End this interview and start a new one?")) return;
    setMessages([]);
    setAnswer("");
    setError("");
  }

  if (!started) {
    return (
      <div className="card p-5 sm:p-7">
        <h2 className="text-xl font-bold">Set up your interview</h2>
        <p className="mt-2 text-sm leading-6 text-gray-400">
          The AI interviewer asks five questions, one at a time. After each answer you get a score out of 10, what you
          missed and a model answer. At the end you get an overall report.
        </p>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-gray-300">Topic</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {interviewTopics.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={topic === item.id}
                onClick={() => setTopic(item.id)}
                className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                  topic === item.id
                    ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                    : "border-line text-gray-400 hover:border-cyan-400/60"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold text-gray-300">Experience</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {interviewLevels.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={level === item}
                onClick={() => setLevel(item)}
                className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                  level === item
                    ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
                    : "border-line text-gray-400 hover:border-cyan-400/60"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        {error ? <p className="mt-5 text-sm text-rose-400">{error}</p> : null}

        <button type="button" className="button-primary mt-6" disabled={loading} onClick={() => void send([])}>
          {loading ? <LoaderCircle size={16} className="animate-spin" /> : <Sparkles size={16} />}
          {loading ? "Starting…" : "Start interview"}
        </button>
      </div>
    );
  }

  return (
    <div className="card flex flex-col p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <p className="text-sm font-semibold text-gray-300">
          {interviewTopics.find((item) => item.id === topic)?.label} · {level}
        </p>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold text-gray-400 transition hover:border-violet-400"
        >
          <RotateCcw size={13} /> New interview
        </button>
      </div>

      <div className="grid gap-4 px-4 py-5 sm:px-5" aria-live="polite">
        {messages.map((message, index) =>
          message.role === "assistant" ? (
            <div key={index} className="flex gap-3">
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet-600 !text-white">
                <Sparkles size={15} />
              </span>
              <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm border border-line bg-white/[0.03] px-4 py-3">
                <AiMarkdown text={message.content} />
              </div>
            </div>
          ) : (
            <div key={index} className="flex flex-row-reverse gap-3">
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cyan-600 !text-white">
                <UserRound size={15} />
              </span>
              <p className="min-w-0 max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-cyan-500/10 px-4 py-3 text-sm leading-6 text-gray-200">
                {message.content}
              </p>
            </div>
          ),
        )}
        {loading ? (
          <p className="flex items-center gap-2 pl-11 text-sm text-gray-400">
            <LoaderCircle size={15} className="animate-spin" /> The interviewer is reading your answer…
          </p>
        ) : null}
        <div ref={endRef} />
      </div>

      <div className="border-t border-line p-4">
        {error ? <p className="mb-3 text-sm text-rose-400">{error}</p> : null}
        {finished ? (
          <p className="text-sm text-gray-400">This interview has ended. Start a new one to keep practising.</p>
        ) : (
          <>
            <label htmlFor="interview-answer" className="sr-only">
              Your answer
            </label>
            <textarea
              id="interview-answer"
              rows={4}
              value={answer}
              maxLength={maxInterviewAnswerLength}
              onChange={(event) => setAnswer(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                  event.preventDefault();
                  void submit();
                }
              }}
              placeholder="Type your answer as you would say it in the interview…"
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:text-white"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-gray-500">Ctrl+Enter to send · AI feedback can make mistakes</span>
              <button type="button" className="button-primary" disabled={loading || !answer.trim()} onClick={() => void submit()}>
                <Send size={15} /> Send answer
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
