"use client";

import { Download, LoaderCircle, Pencil, Plus, RefreshCw, Sparkles, Trash2, Upload } from "lucide-react";
import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { csvColumns, csvTemplate } from "@/lib/english/csv";
import {
  difficulties,
  difficultyLabel,
  entryKinds,
  kindLabel,
  questionTopics,
  type EntryKind,
  type VocabEntry,
} from "@/lib/english/types";
import { quizTextExample } from "@/lib/quiz-format";

// Admin manager for the English module: words (with Hindi fields), CSV import,
// written questions, exam categories and learner statistics. All calls go to
// /api/admin/english/*, which require the admin session.

type Tab = "words" | "import" | "questions" | "categories" | "stats";
type AdminEntry = VocabEntry & { published: boolean };
type Category = { id: string; slug: string; name: string; entries: number };

const input =
  "mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-slate-950 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:bg-white/[0.04] dark:text-white";
const select = input.replace("dark:bg-white/[0.04]", "dark:bg-[#111827]");
const label = "block text-xs font-semibold text-slate-600 dark:text-gray-300";
const smallButton =
  "inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold transition disabled:opacity-50";

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: init?.body ? { "content-type": "application/json" } : undefined,
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body?.error ?? `Request failed (${response.status}).`);
  return body as T;
}

function Message({ text, error }: { text: string; error?: boolean }) {
  if (!text) return null;
  return <p className={`text-sm ${error ? "text-rose-600 dark:text-rose-300" : "text-emerald-700 dark:text-emerald-300"}`}>{text}</p>;
}

export function AdminEnglishManager() {
  const [tab, setTab] = useState<Tab>("words");
  const tabs: { id: Tab; label: string }[] = [
    { id: "words", label: "Words" },
    { id: "import", label: "Import CSV" },
    { id: "questions", label: "Questions" },
    { id: "categories", label: "Exam categories" },
    { id: "stats", label: "Student statistics" },
  ];
  return (
    <section className="card mt-10 p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">English module</p>
      <h2 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">English vocabulary</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              tab === item.id ? "border-blue-600 bg-blue-600 !text-white" : "border-line text-slate-600 hover:border-blue-400 dark:text-gray-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "words" && <WordsTab />}
        {tab === "import" && <ImportTab />}
        {tab === "questions" && <QuestionsTab />}
        {tab === "categories" && <CategoriesTab />}
        {tab === "stats" && <StatsTab />}
      </div>
    </section>
  );
}

function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const reload = useCallback(() => {
    api<{ categories: Category[] }>("/api/admin/english/categories")
      .then((data) => setCategories(data.categories))
      .catch(() => setCategories([]));
  }, []);
  useEffect(reload, [reload]);
  return { categories, reload };
}

// ---------- Words ----------

const emptyEntry = (kind: EntryKind = "word"): AdminEntry => ({
  id: "",
  kind,
  headword: "",
  hindi: "",
  transliteration: "",
  definition: "",
  example: "",
  exampleHindi: "",
  literal: "",
  partOfSpeech: "",
  difficulty: "medium",
  variants: [],
  synonyms: [],
  antonyms: [],
  categories: [],
  published: true,
});

function WordsTab() {
  const { categories } = useCategories();
  const [entries, setEntries] = useState<AdminEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [kind, setKind] = useState("");
  const [q, setQ] = useState("");
  const [missing, setMissing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", error: false });
  const [editing, setEditing] = useState<AdminEntry | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), pageSize: "25" });
    if (kind) params.set("kind", kind);
    if (q.trim()) params.set("q", q.trim());
    if (missing) params.set("missing", "hindi");
    try {
      const data = await api<{ entries: AdminEntry[]; total: number; pageCount: number }>(`/api/admin/english/entries?${params}`);
      setEntries(data.entries);
      setTotal(data.total);
      setPageCount(data.pageCount);
    } catch (error) {
      setMessage({ text: (error as Error).message, error: true });
    } finally {
      setLoading(false);
    }
  }, [page, kind, q, missing]);

  useEffect(() => {
    void load();
  }, [load]);

  async function loadStarter() {
    if (!window.confirm("Load the starter set? Existing starter words are refreshed with the original text; your other words are not touched.")) return;
    setLoading(true);
    try {
      const result = await api<{ created: number; updated: number }>("/api/admin/english/seed", { method: "POST" });
      setMessage({ text: `Starter set loaded: ${result.created} added, ${result.updated} updated.`, error: false });
      await load();
    } catch (error) {
      setMessage({ text: (error as Error).message, error: true });
      setLoading(false);
    }
  }

  async function remove(entry: AdminEntry) {
    if (!window.confirm(`Delete "${entry.headword}"? Learner progress for it is deleted too.`)) return;
    try {
      await api(`/api/admin/english/entries?id=${encodeURIComponent(entry.id)}`, { method: "DELETE" });
      setMessage({ text: `Deleted "${entry.headword}".`, error: false });
      await load();
    } catch (error) {
      setMessage({ text: (error as Error).message, error: true });
    }
  }

  if (editing) {
    return (
      <EntryForm
        entry={editing}
        categories={categories}
        onCancel={() => setEditing(null)}
        onSaved={(text) => {
          setEditing(null);
          setMessage({ text, error: false });
          void load();
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="button-primary !px-4 !py-2.5" onClick={() => setEditing(emptyEntry())}>
          <Plus className="h-4 w-4" /> Add entry
        </button>
        <button type="button" className="button-secondary !px-4 !py-2.5" onClick={loadStarter} disabled={loading}>
          <RefreshCw className="h-4 w-4" /> Load starter set
        </button>
      </div>
      <form
        className="grid gap-2 sm:grid-cols-[1fr_auto_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          setPage(1);
          void load();
        }}
      >
        <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search word, Hindi or meaning" className={input} />
        <select value={kind} onChange={(event) => { setKind(event.target.value); setPage(1); }} className={select}>
          <option value="">All types</option>
          {entryKinds.map((item) => (
            <option key={item} value={item}>
              {kindLabel[item]}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-gray-300">
          <input type="checkbox" checked={missing} onChange={(event) => { setMissing(event.target.checked); setPage(1); }} /> Missing Hindi details
        </label>
      </form>
      <Message text={message.text} error={message.error} />
      <p className="text-xs text-slate-500 dark:text-gray-400">
        {loading ? "Loading…" : `${total} entries`} · Until entries exist here, the site shows the built-in starter set.
      </p>
      <ul className="divide-y divide-line rounded-xl border border-line">
        {entries.map((entry) => (
          <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
            <div className="min-w-0">
              <p className="font-semibold text-slate-950 dark:text-white">
                {entry.headword}{" "}
                <span lang="hi" className="font-normal text-blue-700 dark:text-blue-300">
                  {entry.hindi}
                </span>
                {!entry.published && <span className="ml-2 rounded bg-amber-500/15 px-1.5 text-xs text-amber-800 dark:text-amber-200">Draft</span>}
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-gray-400">
                {kindLabel[entry.kind]} · {difficultyLabel[entry.difficulty]} · {entry.categories.join(", ") || "no exam"}
                {!entry.transliteration && entry.kind !== "idiom" ? " · no pronunciation" : ""}
                {entry.example && !entry.exampleHindi ? " · no Hindi example" : ""}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setEditing(entry)} className={`${smallButton} border-blue-400/40 text-blue-600`}>
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button type="button" onClick={() => remove(entry)} className={`${smallButton} border-rose-400/40 text-rose-500`}>
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </li>
        ))}
        {!loading && entries.length === 0 && <li className="p-4 text-sm text-slate-500 dark:text-gray-400">No entries. Load the starter set or import a CSV.</li>}
      </ul>
      {pageCount > 1 && (
        <div className="flex items-center justify-between">
          <button type="button" className="button-secondary !px-3 !py-2" disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span className="text-xs text-slate-500 dark:text-gray-400">
            Page {page} of {pageCount}
          </span>
          <button type="button" className="button-secondary !px-3 !py-2" disabled={page >= pageCount} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

function EntryForm({
  entry,
  categories,
  onCancel,
  onSaved,
}: {
  entry: AdminEntry;
  categories: Category[];
  onCancel: () => void;
  onSaved: (message: string) => void;
}) {
  const [form, setForm] = useState({
    ...entry,
    synonymsText: entry.synonyms.join("; "),
    antonymsText: entry.antonyms.join("; "),
    variantsText: entry.variants.join("; "),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [suggestion, setSuggestion] = useState<{ field: "hindi" | "exampleHindi"; text: string } | null>(null);
  const [suggestError, setSuggestError] = useState("");

  const set = (field: string) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  async function suggest(field: "hindi" | "exampleHindi") {
    setSuggestError("");
    setSuggestion(null);
    const text = field === "hindi" ? form.headword : form.example;
    if (!text.trim()) return;
    try {
      const data = await api<{ text: string }>("/api/admin/english/translate", { method: "POST", body: JSON.stringify({ text }) });
      setSuggestion({ field, text: data.text });
    } catch (cause) {
      setSuggestError((cause as Error).message);
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const payload = {
      id: entry.id || undefined,
      kind: form.kind,
      headword: form.headword,
      hindi: form.hindi,
      transliteration: form.transliteration,
      definition: form.definition,
      example: form.example,
      exampleHindi: form.exampleHindi,
      literal: form.literal,
      partOfSpeech: form.partOfSpeech,
      difficulty: form.difficulty,
      synonyms: form.synonymsText,
      antonyms: form.antonymsText,
      variants: form.variantsText,
      categories: form.categories,
      published: form.published,
    };
    try {
      await api("/api/admin/english/entries", { method: entry.id ? "PUT" : "POST", body: JSON.stringify(payload) });
      onSaved(`Saved "${form.headword}".`);
    } catch (cause) {
      setError((cause as Error).message);
      setSaving(false);
    }
  }

  const kind = form.kind;
  const headLabel = kind === "one_word" ? "Answer word" : kind === "idiom" ? "Idiom / phrase" : kind === "spelling" ? "Correct spelling" : "Word";

  return (
    <form onSubmit={submit} className="space-y-4">
      <h3 className="text-lg font-bold text-slate-950 dark:text-white">{entry.id ? `Edit "${entry.headword}"` : "New entry"}</h3>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className={label}>
          Type
          <select value={kind} onChange={set("kind")} className={select}>
            {entryKinds.map((item) => (
              <option key={item} value={item}>
                {kindLabel[item]}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          Difficulty
          <select value={form.difficulty} onChange={set("difficulty")} className={select}>
            {difficulties.map((item) => (
              <option key={item} value={item}>
                {difficultyLabel[item]}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          Part of speech
          <input value={form.partOfSpeech} onChange={set("partOfSpeech")} maxLength={30} className={input} placeholder="adjective" />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={label}>
          {headLabel} *
          <input value={form.headword} onChange={set("headword")} maxLength={200} required className={input} />
        </label>
        <label className={label}>
          Hindi meaning *
          <input lang="hi" value={form.hindi} onChange={set("hindi")} maxLength={300} required className={input} />
          <button type="button" onClick={() => suggest("hindi")} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline">
            <Sparkles className="h-3 w-3" /> Suggest (free machine translation, review before saving)
          </button>
        </label>
        {kind !== "idiom" && (
          <label className={label}>
            Hindi pronunciation (Devanagari)
            <input lang="hi" value={form.transliteration} onChange={set("transliteration")} maxLength={120} className={input} placeholder="एबैंडन" />
          </label>
        )}
        {kind === "idiom" && (
          <label className={label}>
            Literal (word-for-word) meaning
            <input lang="hi" value={form.literal} onChange={set("literal")} maxLength={300} className={input} placeholder="बर्फ़ तोड़ना" />
          </label>
        )}
      </div>
      {suggestion && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-900 dark:text-amber-100">
          <span>
            Machine suggestion: <strong lang="hi">{suggestion.text}</strong>
          </span>
          <button
            type="button"
            className={`${smallButton} border-amber-500/50`}
            onClick={() => {
              setForm((current) => ({ ...current, [suggestion.field]: suggestion.text }));
              setSuggestion(null);
            }}
          >
            Use it
          </button>
          <button type="button" className={`${smallButton} border-line`} onClick={() => setSuggestion(null)}>
            Dismiss
          </button>
        </div>
      )}
      {suggestError && <Message text={suggestError} error />}
      <label className={label}>
        {kind === "one_word" ? "Description it replaces *" : "Simple English meaning *"}
        <textarea value={form.definition} onChange={set("definition")} maxLength={600} required rows={2} className={input} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={label}>
          Example sentence (English)
          <textarea value={form.example} onChange={set("example")} maxLength={600} rows={2} className={input} />
        </label>
        <label className={label}>
          Example translation (Hindi)
          <textarea lang="hi" value={form.exampleHindi} onChange={set("exampleHindi")} maxLength={600} rows={2} className={input} />
          <button type="button" onClick={() => suggest("exampleHindi")} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline">
            <Sparkles className="h-3 w-3" /> Suggest
          </button>
        </label>
      </div>
      {kind === "word" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={label}>
            Synonyms (separate with ;)
            <input value={form.synonymsText} onChange={set("synonymsText")} className={input} placeholder="Desert; Forsake" />
          </label>
          <label className={label}>
            Antonyms (separate with ;)
            <input value={form.antonymsText} onChange={set("antonymsText")} className={input} placeholder="Retain; Keep" />
          </label>
        </div>
      )}
      {(kind === "spelling" || kind === "idiom") && (
        <label className={label}>
          {kind === "spelling" ? "Wrong spellings (at least 3, separate with ;) *" : "Similar phrases (separate with ;)"}
          <input value={form.variantsText} onChange={set("variantsText")} className={input} />
        </label>
      )}
      <fieldset>
        <legend className={label}>Exams</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {categories.map((category) => (
            <label key={category.slug} className="flex items-center gap-1.5 text-sm text-slate-700 dark:text-gray-200">
              <input
                type="checkbox"
                checked={form.categories.includes(category.slug)}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    categories: event.target.checked ? [...current.categories, category.slug] : current.categories.filter((slug) => slug !== category.slug),
                  }))
                }
              />
              {category.name}
            </label>
          ))}
          {categories.length === 0 && <span className="text-xs text-slate-500">Add categories in the Exam categories tab, or load the starter set.</span>}
        </div>
      </fieldset>
      <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-gray-200">
        <input type="checkbox" checked={form.published} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} />
        Published (visible to learners)
      </label>
      <Message text={error} error />
      <div className="flex gap-2">
        <button type="submit" className="button-primary" disabled={saving}>
          {saving && <LoaderCircle className="h-4 w-4 animate-spin" />} Save
        </button>
        <button type="button" className="button-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

// ---------- CSV import ----------

type ImportResult = {
  dryRun: boolean;
  created: number;
  updated: number;
  errors: { row: number; message: string }[];
  preview?: { row: number; kind: string; headword: string; hindi: string }[];
};

function ImportTab() {
  const [csv, setCsv] = useState("");
  const [result, setResult] = useState<ImportResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function downloadTemplate() {
    const blob = new Blob([`﻿${csvTemplate}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "english-vocabulary-template.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 2_000_000) {
      setError("The file is larger than 2 MB. Split it into smaller files.");
      return;
    }
    setCsv(await file.text());
    setResult(null);
    setError("");
  }

  async function run(dryRun: boolean) {
    setBusy(true);
    setError("");
    try {
      setResult(await api<ImportResult>("/api/admin/english/import", { method: "POST", body: JSON.stringify({ csv, dryRun }) }));
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600 dark:text-gray-300">
        Columns: <code className="text-xs">{csvColumns.join(", ")}</code>. Required: type, word, hindi, meaning. Separate lists with “;”. Rows that already exist
        (same type and word) are updated. Save the file as UTF-8 so Hindi is kept.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="button-secondary !px-4 !py-2.5" onClick={downloadTemplate}>
          <Download className="h-4 w-4" /> Download template
        </button>
        <label className="button-secondary cursor-pointer !px-4 !py-2.5">
          <Upload className="h-4 w-4" /> Choose CSV file
          <input type="file" accept=".csv,text/csv" onChange={onFile} className="sr-only" />
        </label>
      </div>
      <textarea
        value={csv}
        onChange={(event) => {
          setCsv(event.target.value);
          setResult(null);
        }}
        rows={8}
        placeholder="…or paste CSV here"
        className={`${input} font-mono text-xs`}
      />
      <div className="flex flex-wrap gap-2">
        <button type="button" className="button-secondary !px-4 !py-2.5" disabled={!csv.trim() || busy} onClick={() => run(true)}>
          Check (dry run)
        </button>
        <button type="button" className="button-primary !px-4 !py-2.5" disabled={!csv.trim() || busy || !result?.dryRun} onClick={() => run(false)}>
          {busy && <LoaderCircle className="h-4 w-4 animate-spin" />} Import
        </button>
      </div>
      <Message text={error} error />
      {result && (
        <div className="space-y-3 rounded-xl border border-line p-4 text-sm text-slate-700 dark:text-gray-200">
          <p className="font-semibold">
            {result.dryRun ? "Check result" : "Imported"}: {result.created} new, {result.updated} updated, {result.errors.length} with errors.
          </p>
          {result.errors.length > 0 && (
            <ul className="max-h-48 list-disc overflow-auto pl-5 text-rose-600 dark:text-rose-300">
              {result.errors.map((item) => (
                <li key={`${item.row}-${item.message}`}>
                  Row {item.row}: {item.message}
                </li>
              ))}
            </ul>
          )}
          {result.dryRun && result.preview && result.preview.length > 0 && (
            <div>
              <p className="text-xs text-slate-500">First rows:</p>
              <ul className="mt-1 space-y-0.5">
                {result.preview.map((item) => (
                  <li key={item.row}>
                    Row {item.row}: {kindLabel[item.kind as EntryKind] ?? item.kind} · {item.headword} — <span lang="hi">{item.hindi}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-slate-500">Rows with errors are skipped. Press Import to save the valid rows.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- Questions ----------

type QuestionRow = { id: string; topic: string; question: string; difficulty: string; options: { text: string; isCorrect: boolean }[] };

function QuestionsTab() {
  const [questions, setQuestions] = useState<QuestionRow[]>([]);
  const [topic, setTopic] = useState<string>("synonym");
  const [difficulty, setDifficulty] = useState("medium");
  const [text, setText] = useState("");
  const [message, setMessage] = useState({ text: "", error: false });

  const load = useCallback(() => {
    api<{ questions: QuestionRow[] }>("/api/admin/english/questions")
      .then((data) => setQuestions(data.questions))
      .catch((error) => setMessage({ text: (error as Error).message, error: true }));
  }, []);
  useEffect(load, [load]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    try {
      const result = await api<{ created: number }>("/api/admin/english/questions", { method: "POST", body: JSON.stringify({ topic, difficulty, text }) });
      setMessage({ text: `Added ${result.created} question(s).`, error: false });
      setText("");
      load();
    } catch (error) {
      setMessage({ text: (error as Error).message, error: true });
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this question?")) return;
    try {
      await api(`/api/admin/english/questions?id=${id}`, { method: "DELETE" });
      load();
    } catch (error) {
      setMessage({ text: (error as Error).message, error: true });
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="space-y-3">
        <p className="text-sm text-slate-600 dark:text-gray-300">
          Most practice questions are generated from the word list. Add your own MCQs here (for example grammar or previous-year questions); they are mixed
          into practice and mock tests.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={label}>
            Topic
            <select value={topic} onChange={(event) => setTopic(event.target.value)} className={select}>
              {questionTopics.map((item) => (
                <option key={item} value={item}>
                  {item.replace("_", " ")}
                </option>
              ))}
            </select>
          </label>
          <label className={label}>
            Difficulty
            <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} className={select}>
              {difficulties.map((item) => (
                <option key={item} value={item}>
                  {difficultyLabel[item]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className={label}>
          Questions (Q: question, - wrong option, * correct option, &gt; explanation; blank line between questions)
          <textarea value={text} onChange={(event) => setText(event.target.value)} rows={8} placeholder={quizTextExample} className={`${input} font-mono text-xs`} />
        </label>
        <button type="submit" className="button-primary !px-4 !py-2.5" disabled={!text.trim()}>
          <Plus className="h-4 w-4" /> Add questions
        </button>
        <Message text={message.text} error={message.error} />
      </form>
      <ul className="divide-y divide-line rounded-xl border border-line">
        {questions.map((question) => (
          <li key={question.id} className="flex items-start justify-between gap-3 p-3 text-sm">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{question.question}</p>
              <p className="text-xs text-slate-500 dark:text-gray-400">
                {question.topic} · {question.difficulty} · answer: {question.options.find((option) => option.isCorrect)?.text}
              </p>
            </div>
            <button type="button" onClick={() => remove(question.id)} className={`${smallButton} border-rose-400/40 text-rose-500`}>
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
        {questions.length === 0 && <li className="p-4 text-sm text-slate-500 dark:text-gray-400">No written questions yet.</li>}
      </ul>
    </div>
  );
}

// ---------- Categories ----------

function CategoriesTab() {
  const { categories, reload } = useCategories();
  const [name, setName] = useState("");
  const [message, setMessage] = useState({ text: "", error: false });

  async function add(event: FormEvent) {
    event.preventDefault();
    try {
      await api("/api/admin/english/categories", { method: "POST", body: JSON.stringify({ name }) });
      setName("");
      setMessage({ text: "Category added.", error: false });
      reload();
    } catch (error) {
      setMessage({ text: (error as Error).message, error: true });
    }
  }

  async function remove(category: Category) {
    if (!window.confirm(`Delete ${category.name}? Entries stay, but lose this exam tag.`)) return;
    try {
      await api(`/api/admin/english/categories?id=${category.id}`, { method: "DELETE" });
      reload();
    } catch (error) {
      setMessage({ text: (error as Error).message, error: true });
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={add} className="flex gap-2">
        <input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} placeholder="e.g. SSC CHSL" className={input} />
        <button type="submit" className="button-primary shrink-0 !px-4 !py-2.5" disabled={!name.trim()}>
          <Plus className="h-4 w-4" /> Add
        </button>
      </form>
      <Message text={message.text} error={message.error} />
      <ul className="divide-y divide-line rounded-xl border border-line">
        {categories.map((category) => (
          <li key={category.id} className="flex items-center justify-between p-3 text-sm">
            <span className="text-slate-900 dark:text-white">
              {category.name} <span className="text-xs text-slate-500">({category.slug}) · {category.entries} entries</span>
            </span>
            <button type="button" onClick={() => remove(category)} className={`${smallButton} border-rose-400/40 text-rose-500`}>
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
        {categories.length === 0 && <li className="p-4 text-sm text-slate-500 dark:text-gray-400">No categories yet. Loading the starter set adds six.</li>}
      </ul>
    </div>
  );
}

// ---------- Stats ----------

type Stats = {
  entries: Record<string, number>;
  questions: number;
  learners: number;
  activeThisWeek: number;
  answered: number;
  accuracy: number;
  bookmarks: number;
  week: { day: string; attempts: number; answered: number; correct: number }[];
  mostMissed: { id: string; headword: string; kind: string; wrong: number; correct: number }[];
};

function StatsTab() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api<Stats>("/api/admin/english/stats")
      .then(setStats)
      .catch((cause) => setError((cause as Error).message));
  }, []);
  if (error) return <Message text={error} error />;
  if (!stats) return <p className="text-sm text-slate-500">Loading…</p>;

  const tiles = [
    ["Learners (anonymous)", stats.learners],
    ["Active this week", stats.activeThisWeek],
    ["Questions answered", stats.answered],
    ["Average accuracy", `${stats.accuracy}%`],
    ["Bookmarks", stats.bookmarks],
    ["Written questions", stats.questions],
    ...entryKinds.map((kind) => [kindLabel[kind], stats.entries[kind] ?? 0] as const),
  ] as const;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {tiles.map(([name, value]) => (
          <div key={name} className="rounded-xl border border-line p-3">
            <p className="text-xs text-slate-500 dark:text-gray-400">{name}</p>
            <p className="text-xl font-black tabular-nums text-slate-950 dark:text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm text-slate-700 dark:text-gray-200">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="py-2">Day</th>
              <th>Attempts</th>
              <th>Answered</th>
              <th>Accuracy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {stats.week.map((day) => (
              <tr key={day.day}>
                <td className="py-2">{day.day}</td>
                <td className="tabular-nums">{day.attempts}</td>
                <td className="tabular-nums">{day.answered}</td>
                <td className="tabular-nums">{day.answered ? `${Math.round((day.correct / day.answered) * 100)}%` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h3 className="font-bold text-slate-950 dark:text-white">Most missed words</h3>
        {stats.mostMissed.length ? (
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-700 dark:text-gray-200">
            {stats.mostMissed.map((item) => (
              <li key={item.id}>
                {item.headword} — {item.wrong} wrong, {item.correct} right
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-1 text-sm text-slate-500">No data yet.</p>
        )}
      </div>
    </div>
  );
}
