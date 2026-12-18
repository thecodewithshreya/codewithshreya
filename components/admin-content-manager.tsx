"use client";

import { AlertCircle, BookOpenText, CheckCircle2, FileQuestion, GraduationCap, History, ListChecks, LoaderCircle, LogOut, Pencil, PlayCircle, Sparkles, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import type { FormEvent, MouseEvent } from "react";
import { useEffect, useState } from "react";
import { useAiRequest } from "@/components/ai-help";
import { DynamicArticleContent } from "@/components/dynamic-article-content";
import { clearDraft, draftKey, readDraft, saveDraft, type AdminDraft } from "@/lib/admin-drafts";
import type { getAdminContent } from "@/lib/dynamic-content";
import { formatPyqText, pyqTextExample } from "@/lib/pyq-format";
import { chapterLabel, pyqSubjects } from "@/lib/pyq-practice";
import { formatQuizText, quizTextExample } from "@/lib/quiz-format";

type AdminContent = Awaited<ReturnType<typeof getAdminContent>>;
type ContentType = "article" | "video" | "quiz" | "pyq" | "practice";
type SelectOption = string | { label: string; value: string };
type FormValues = Record<string, string>;
type EditableContent = {
  id: string;
  type: ContentType;
  title: string;
  meta: string;
  values: FormValues;
};

const contentTypes: {
  id: ContentType;
  label: string;
  icon: typeof BookOpenText;
}[] = [
  { id: "article", label: "Blog", icon: BookOpenText },
  { id: "video", label: "Video", icon: PlayCircle },
  { id: "quiz", label: "Quiz", icon: FileQuestion },
  { id: "pyq", label: "PYQ", icon: GraduationCap },
  { id: "practice", label: "PYQ practice", icon: ListChecks },
];

// Card colours come from the subject (lib/palette.ts), so the forms no longer ask for one.

const saveMessageKey = "codewithshreya-admin-save-message";

export function AdminContentManager({ content }: { content: AdminContent }) {
  const router = useRouter();
  const [activeType, setActiveType] = useState<ContentType>("article");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [editItem, setEditItem] = useState<EditableContent | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [restored, setRestored] = useState<{ key: string; draft: AdminDraft } | null>(null);
  const editing = editItem?.type === activeType ? editItem : null;
  const currentDraftKey = draftKey(activeType, editing?.id);
  // Matched by key: on a tab switch the form remounts before the effect below
  // runs, and must not start from the previous form's draft.
  const restoredDraft = restored?.key === currentDraftKey ? restored.draft : null;

  // Bring back what was typed into this form before a reload or tab switch.
  // The form remounts so every field, including the article editor, starts from it.
  useEffect(() => {
    const draft = readDraft(currentDraftKey);
    setRestored(draft ? { key: currentDraftKey, draft } : null);
    if (draft) setFormKey((value) => value + 1);
  }, [currentDraftKey]);

  useEffect(() => {
    const savedMessage = sessionStorage.getItem(saveMessageKey);

    if (savedMessage) {
      setMessage(savedMessage);
      sessionStorage.removeItem(saveMessageKey);
    }
  }, []);

  useEffect(() => {
    if (!message) {
      return;
    }

    const timeout = window.setTimeout(() => setMessage(""), 7000);
    return () => window.clearTimeout(timeout);
  }, [message]);

  async function submitContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSaving(true);
    setMessage("");
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const editing = editItem?.type === activeType ? editItem : null;

    const response = await fetch("/api/admin/content", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: activeType,
        ...(editing ? { id: editing.id } : {}),
        ...payload,
      }),
    });

    if (!response.ok) {
      const result = await response.json().catch(() => null);
      setError(result?.error ?? "Unable to save content.");
      setSaving(false);
      return;
    }

    const activeLabel = contentTypes.find((item) => item.id === activeType)?.label ?? "Content";
    const successMessage = `${activeLabel} ${editing ? "updated" : "saved"} successfully. Public pages are updated.`;

    form.reset();
    clearDraft(draftKey(activeType, editing?.id));
    setRestored(null);
    setEditItem(null);
    setFormKey((value) => value + 1);
    sessionStorage.setItem(saveMessageKey, successMessage);
    setMessage(successMessage);
    setSaving(false);
    router.refresh();
  }

  function beginEdit(item: EditableContent) {
    setActiveType(item.type);
    setEditItem(item);
    setMessage("");
    setError("");
    setFormKey((value) => value + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    clearDraft(currentDraftKey);
    setEditItem(null);
    setMessage("");
    setError("");
    setFormKey((value) => value + 1);
  }

  async function deleteItem(item: EditableContent) {
    const ok = window.confirm(`Delete "${item.title}"? This cannot be undone.`);
    if (!ok) return;

    setSaving(true);
    setMessage("");
    setError("");

    const response = await fetch("/api/admin/content", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: item.type, id: item.id }),
    });

    if (!response.ok) {
      const result = await response.json().catch(() => null);
      setError(result?.error ?? "Unable to delete content.");
      setSaving(false);
      return;
    }

    clearDraft(draftKey(item.type, item.id));

    if (editItem?.id === item.id) {
      setEditItem(null);
      setFormKey((value) => value + 1);
    }

    const successMessage = `"${item.title}" deleted successfully.`;
    sessionStorage.setItem(saveMessageKey, successMessage);
    setMessage(successMessage);
    setSaving(false);
    router.refresh();
  }

  function discardDraft() {
    clearDraft(currentDraftKey);
    setRestored(null);
    setFormKey((value) => value + 1);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  const formStart = restoredDraft?.values ?? editing?.values;
  const activeLabel = contentTypes.find((item) => item.id === activeType)?.label ?? "Content";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="card p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {contentTypes.map(({ id, label, icon: Icon }) => {
              const active = activeType === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setActiveType(id);
                    setEditItem(null);
                    setFormKey((value) => value + 1);
                    setMessage("");
                    setError("");
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "border-violet-500 bg-violet-600 !text-white shadow-lg shadow-violet-950/20"
                      : "border-line bg-white/80 text-slate-600 hover:border-violet-400 dark:bg-white/[0.04] dark:text-gray-300"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-rose-400 hover:text-rose-500 dark:text-gray-300"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>

        {content.unavailable.includes(activeType) ? (
          <div className="mt-5">
            <StatusBanner
              tone="error"
              message={`Existing ${activeLabel.toLowerCase()} items could not be loaded from the database, so saving may fail too. If the schema changed recently, run npm run db:deploy. The server log has the details.`}
            />
          </div>
        ) : null}

        <div className="mt-5" aria-live="polite" aria-atomic="true">
          {message ? <StatusBanner tone="success" message={message} /> : null}
          {error ? <StatusBanner tone="error" message={error} /> : null}
        </div>

        {editing ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-500/30 bg-violet-500/10 px-4 py-3">
            <div>
              <p className="text-sm font-bold text-violet-200">Editing</p>
              <p className="text-sm text-slate-500 dark:text-gray-300">{editing.title}</p>
            </div>
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-semibold text-slate-600 hover:border-violet-400 dark:text-gray-300"
            >
              <X size={16} />
              Cancel edit
            </button>
          </div>
        ) : null}

        {restoredDraft ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3">
            <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-gray-300">
              <History size={16} className="shrink-0 text-amber-500" />
              Restored your unsaved draft from{" "}
              {new Date(restoredDraft.savedAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}.
            </p>
            <button
              type="button"
              onClick={discardDraft}
              className="inline-flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-semibold text-slate-600 hover:border-rose-400 hover:text-rose-500 dark:text-gray-300"
            >
              <Trash2 size={16} />
              Discard draft
            </button>
          </div>
        ) : null}

        <form
          key={`${activeType}-${formKey}`}
          onSubmit={submitContent}
          onInput={(event) => saveDraft(currentDraftKey, formValues(event.currentTarget))}
          className="mt-6 grid gap-4"
        >
          {activeType === "article" ? <ArticleFields values={formStart} /> : null}
          {activeType === "video" ? <VideoFields values={formStart} /> : null}
          {activeType === "quiz" ? <QuizFields values={formStart} /> : null}
          {activeType === "pyq" ? <PyqFields values={formStart} /> : null}
          {activeType === "practice" ? <PracticeFields values={formStart} /> : null}

          <button type="submit" className="button-primary w-full sm:w-fit" disabled={saving}>
            {saving
              ? "Saving..."
              : `${editing ? "Update" : "Add"} ${contentTypes.find((item) => item.id === activeType)?.label}`}
          </button>
        </form>
      </div>

      <aside className="card p-5">
        <p className="eyebrow">Database content</p>
        <div className="mt-4 grid gap-3">
          <AdminCount label="Blogs" value={content.unavailable.includes("article") ? null : content.articles.length} />
          <AdminCount label="Videos" value={content.unavailable.includes("video") ? null : content.videos.length} />
          <AdminCount label="Quizzes" value={content.unavailable.includes("quiz") ? null : content.quizzes.length} />
          <AdminCount label="PYQs" value={content.unavailable.includes("pyq") ? null : content.pyqs.length} />
          <AdminCount
            label="Practice questions"
            value={
              content.unavailable.includes("practice")
                ? null
                : content.practice.reduce((sum, set) => sum + set.items.length, 0)
            }
          />
        </div>
        <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-gray-400">
          Static content stays in code. New admin content is stored in Neon/Postgres
          and appears before static cards.
        </p>
        <ManagedContentList
          activeType={activeType}
          content={content}
          onEdit={beginEdit}
          onDelete={deleteItem}
          busy={saving}
        />
      </aside>
    </div>
  );
}

function formValues(form: HTMLFormElement): FormValues {
  return Object.fromEntries(
    [...new FormData(form).entries()].filter((entry): entry is [string, string] => typeof entry[1] === "string"),
  );
}

function StatusBanner({
  tone,
  message,
}: {
  tone: "success" | "error";
  message: string;
}) {
  const success = tone === "success";
  const Icon = success ? CheckCircle2 : AlertCircle;

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm ${
        success
          ? "border-emerald-400/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
          : "border-rose-400/40 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
      }`}
    >
      <Icon size={18} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

function ArticleFields({ values }: { values?: FormValues }) {
  return (
    <>
      <Field name="title" label="Blog title" defaultValue={values?.title} required />
      <Field name="slug" label="Slug" placeholder="ip-addressing-basics" defaultValue={values?.slug} />
      <Select name="category" label="Category" options={["Computer Networks", "DBMS", "DotNet", "Data Structures", "Algorithms", "Operating Systems", "Programming", "Career", "DevOps"]} defaultValue={values?.category} />
      <Field name="excerpt" label="Short excerpt" defaultValue={values?.excerpt} required />
      <Field name="readTime" label="Read time" placeholder="8 min read" defaultValue={values?.readTime} />
      <ArticleContentEditor defaultValue={values?.content} />
    </>
  );
}

const articleSyntaxHelp = [
  ["## Heading", "Section heading (### for a smaller one)"],
  ["**bold**, `code`, [text](https://…)", "Inline formatting and links"],
  ["- item  /  1. item", "Bulleted or numbered list"],
  ["> text", "Callout quote"],
  ["| A | B |", "Table (first row is the header)"],
  ["![caption](https://…/image.png)", "Image on its own line"],
  ["```quiz … ```", "Quick-check questions, same format as quizzes"],
  ["``` … ```", "Code block"],
] as const;

// Asks Claude for a first draft from what is already in the form, then hands
// the text back. The caller fires an input event so the draft autosaves.
function AiDraftButton({
  kind,
  label,
  onDraft,
}: {
  kind: "article" | "quiz";
  label: string;
  onDraft: (text: string, form: HTMLFormElement) => void;
}) {
  const ai = useAiRequest();

  async function draft(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form) return;
    const values = formValues(form);
    const title = values.title?.trim();
    if (!title) {
      window.alert("Enter a title first, so the AI knows what to write about.");
      return;
    }

    const notes =
      kind === "article"
        ? [values.category && `Category: ${values.category}`, values.excerpt && `Excerpt: ${values.excerpt}`]
        : [
            values.topic && `Topic: ${values.topic}`,
            values.level && `Level: ${values.level}`,
            values.tags && `Tags: ${values.tags}`,
          ];
    const text = await ai.run("/api/admin/ai-draft", { kind, title, notes: notes.filter(Boolean).join("\n") });
    if (text) onDraft(text, form);
  }

  return (
    <span className="inline-flex items-center gap-2">
      {ai.status === "error" ? <span className="text-xs font-normal text-rose-500">{ai.text}</span> : null}
      <button
        type="button"
        onClick={(event) => void draft(event)}
        disabled={ai.status === "loading"}
        className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 px-3 py-1.5 text-xs font-semibold text-violet-500 transition hover:bg-violet-500/10 disabled:opacity-60"
      >
        {ai.status === "loading" ? <LoaderCircle size={14} className="animate-spin" /> : <Sparkles size={14} />}
        {ai.status === "loading" ? "Drafting… (up to a minute)" : label}
      </button>
    </span>
  );
}

function notifyFormChanged(field: Element | null) {
  field?.dispatchEvent(new Event("input", { bubbles: true }));
}

function ArticleContentEditor({ defaultValue }: { defaultValue?: string }) {
  const [content, setContent] = useState(defaultValue ?? "");
  const [mode, setMode] = useState<"write" | "preview">("write");

  function applyDraft(text: string, form: HTMLFormElement) {
    if (content.trim() && !window.confirm("Replace the current content with the AI draft?")) return;
    setContent(text);
    setMode("preview");
    // After React has written the new value, so the autosave sees it.
    requestAnimationFrame(() => notifyFormChanged(form.elements.namedItem("content") as Element | null));
  }

  return (
    <div className="text-sm font-semibold text-slate-700 dark:text-gray-300">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span>Blog content</span>
        <AiDraftButton kind="article" label="Draft with AI" onDraft={applyDraft} />
        <div className="inline-flex rounded-xl border border-line p-1" role="tablist" aria-label="Editor mode">
          {(["write", "preview"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={mode === value}
              onClick={() => setMode(value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                mode === value
                  ? "bg-violet-600 !text-white"
                  : "text-slate-500 hover:text-violet-500 dark:text-gray-400"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <textarea
        name="content"
        rows={18}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        onInvalid={() => setMode("write")}
        required
        aria-label="Blog content"
        hidden={mode !== "write"}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 font-mono text-[13px] font-normal leading-6 text-slate-950 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:text-white"
      />

      {mode === "preview" ? (
        <div className="mt-2 max-h-[38rem] overflow-y-auto rounded-xl border border-line bg-white/70 px-5 py-4 font-normal dark:bg-white/[0.03]">
          {content.trim() ? (
            <div className="article-content">
              <DynamicArticleContent content={content} />
            </div>
          ) : (
            <p className="text-slate-500 dark:text-gray-400">Nothing to preview yet.</p>
          )}
        </div>
      ) : null}

      <details className="mt-2 text-xs font-normal text-slate-500 dark:text-gray-400">
        <summary className="cursor-pointer font-semibold">Formatting help</summary>
        <dl className="mt-2 grid gap-1.5 sm:grid-cols-[minmax(0,16rem)_1fr]">
          {articleSyntaxHelp.map(([syntax, meaning]) => (
            <div key={syntax} className="contents">
              <dt>
                <code>{syntax}</code>
              </dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}

function VideoFields({ values }: { values?: FormValues }) {
  return (
    <>
      <Field name="title" label="Video title" defaultValue={values?.title} required />
      <Select name="topic" label="Topic" options={["Core CS", "Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Programming", "System Design"]} defaultValue={values?.topic} />
      <Field name="subject" label="Subject" placeholder="Computer Networks" defaultValue={values?.subject} />
      <Select name="level" label="Level" options={["Beginner", "Intermediate", "Advanced"]} defaultValue={values?.level} />
      <Field name="duration" label="Duration" placeholder="Lecture 1 or 18:40" defaultValue={values?.duration} />
      <Field name="youtubeUrl" label="YouTube URL" placeholder="https://www.youtube.com/watch?v=..." defaultValue={values?.youtubeUrl} />
      <Field name="youtubePlaylistId" label="Playlist ID" defaultValue={values?.youtubePlaylistId} />
      <Field name="description" label="Description" defaultValue={values?.description} required />
    </>
  );
}

function QuizFields({ values }: { values?: FormValues }) {
  return (
    <>
      <Field name="title" label="Quiz title" defaultValue={values?.title} required />
      <Field name="topic" label="Topic" placeholder="TCP / IP / DNS" defaultValue={values?.topic} required />
      <Select name="level" label="Level" options={["Beginner", "Intermediate", "Advanced"]} defaultValue={values?.level} />
      <Field name="tags" label="Tags" placeholder="TCP, IP, DNS" defaultValue={values?.tags} />
      <TextArea
        name="items"
        label="Questions"
        rows={16}
        placeholder={quizTextExample}
        defaultValue={values?.items}
        required
      />
      <div className="-mt-2">
        <AiDraftButton
          kind="quiz"
          label="Write 10 questions with AI"
          onDraft={(text, form) => {
            const items = form.elements.namedItem("items");
            if (!(items instanceof HTMLTextAreaElement)) return;
            if (items.value.trim() && !window.confirm("Replace the current questions with the AI draft?")) return;
            items.value = text;
            notifyFormChanged(items);
          }}
        />
      </div>
      <p className="-mt-2 text-xs leading-5 text-slate-500 dark:text-gray-400">
        Separate questions with a blank line. Start the question with <code>Q:</code>, wrong options with{" "}
        <code>-</code>, the one correct option with <code>*</code>, an optional explanation with <code>&gt;</code>{" "}
        and an optional source such as &quot;GATE CSE 2019&quot; with <code>@</code>.
      </p>
    </>
  );
}

function PyqFields({ values }: { values?: FormValues }) {
  return (
    <>
      <Field name="title" label="Paper title" placeholder="GATE CSE 2025" defaultValue={values?.title} required />
      <Field name="source" label="Source" placeholder="GATE CSE" defaultValue={values?.source} />
      <Field name="questions" label="Paper type" placeholder="Question paper" defaultValue={values?.questions} />
      <Field name="year" label="Year" placeholder="2025" defaultValue={values?.year} required />
      <Field name="fileId" label="Google Drive file ID" defaultValue={values?.fileId} required />
    </>
  );
}

const chapterOptions = pyqSubjects.flatMap((subject) =>
  subject.chapters.map((chapter) => ({
    label: `${subject.name} → ${chapter.name}`,
    value: `${subject.slug}/${chapter.slug}`,
  })),
);

function PracticeFields({ values }: { values?: FormValues }) {
  return (
    <>
      <Select name="chapter" label="Chapter" options={chapterOptions} defaultValue={values?.chapter} />
      <TextArea
        name="items"
        label="Questions"
        rows={18}
        placeholder={pyqTextExample}
        defaultValue={values?.items}
        required
      />
      <div className="-mt-2 text-xs leading-5 text-slate-500 dark:text-gray-400">
        <p>
          Separate questions with a blank line. Start with <code>Q:</code>; lines after it keep their line breaks, so
          short code listings work. Mark wrong options with <code>-</code> and correct ones with <code>*</code> (two or
          more <code>*</code> make a multiple select question). For a numerical answer write <code>= 31</code> or{" "}
          <code>= 0.32 to 0.34</code> instead of options. Write the solution after <code>&gt;</code>.
        </p>
        <p className="mt-1">
          Every question needs an <code>@</code> line with the paper and marks, such as{" "}
          <code>@ GATE CSE 2021 Set 1 | 2 marks</code>. Add <code>| MSQ</code> for a multiple select question with
          only one correct option. Write your own solutions; don&apos;t paste them from other websites.
        </p>
      </div>
    </>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  defaultValue,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:text-white"
      />
    </label>
  );
}

function TextArea({
  name,
  label,
  rows,
  placeholder,
  defaultValue,
  required,
}: {
  name: string;
  label: string;
  rows: number;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300">
      {label}
      <textarea
        name={name}
        rows={rows}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:text-white"
      />
    </label>
  );
}

function Select({
  name,
  label,
  options,
  defaultValue,
}: {
  name: string;
  label: string;
  options: SelectOption[];
  defaultValue?: string;
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300">
      {label}
      <select
        name={name}
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:bg-[#111827] dark:text-white"
      >
        {options.map((option) => (
          <option
            key={typeof option === "string" ? option : option.value}
            value={typeof option === "string" ? option : option.value}
          >
            {typeof option === "string" ? option : option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function ManagedContentList({
  activeType,
  content,
  onEdit,
  onDelete,
  busy,
}: {
  activeType: ContentType;
  content: AdminContent;
  onEdit: (item: EditableContent) => void;
  onDelete: (item: EditableContent) => void;
  busy: boolean;
}) {
  const items = getEditableItems(content, activeType);
  const activeLabel = contentTypes.find((item) => item.id === activeType)?.label ?? "Content";

  return (
    <div className="mt-6 border-t border-line pt-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Manage {activeLabel}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
            Edit or delete admin-created content.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        {items.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-4 text-sm text-slate-500 dark:text-gray-400">
            {content.unavailable.includes(activeType)
              ? `Could not load ${activeLabel.toLowerCase()} items.`
              : `No admin-created ${activeLabel.toLowerCase()} items yet.`}
          </p>
        ) : (
          items.map((item) => (
            <article key={item.id} className="rounded-xl border border-line bg-white/60 p-3 dark:bg-white/[0.035]">
              <h3 className="line-clamp-2 text-sm font-bold text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-gray-400">
                {item.meta}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  disabled={busy}
                  className="inline-flex items-center gap-1 rounded-lg border border-violet-400/40 px-3 py-2 text-xs font-bold text-violet-500 transition hover:bg-violet-500/10 disabled:opacity-50"
                >
                  <Pencil size={14} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item)}
                  disabled={busy}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-400/40 px-3 py-2 text-xs font-bold text-rose-500 transition hover:bg-rose-500/10 disabled:opacity-50"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

function getEditableItems(content: AdminContent, type: ContentType): EditableContent[] {
  if (type === "article") {
    return content.articles
      .filter((article) => article.id)
      .map((article) => ({
        id: article.id,
        type,
        title: article.title,
        meta: `${article.category} - ${article.date}`,
        values: {
          title: article.title,
          slug: article.slug ?? "",
          category: article.category,
          excerpt: article.excerpt,
          readTime: article.date,
          color: article.color,
          content: article.content,
        },
      }));
  }

  if (type === "video") {
    return content.videos
      .filter((video) => video.id)
      .map((video) => ({
        id: video.id ?? "",
        type,
        title: video.title,
        meta: `${video.topic}${video.subject ? ` - ${video.subject}` : ""}`,
        values: {
          title: video.title,
          topic: video.topic,
          subject: video.subject ?? "",
          level: video.level ?? "Beginner",
          duration: video.duration,
          youtubeUrl: video.youtubeUrl ?? "",
          youtubePlaylistId: video.youtubePlaylistId ?? "",
          description: video.description ?? "",
          color: video.color,
        },
      }));
  }

  if (type === "quiz") {
    return content.quizzes
      .filter((quiz) => quiz.id)
      .map((quiz) => ({
        id: quiz.id ?? "",
        type,
        title: quiz.title,
        meta: `${quiz.level} - ${quiz.questions} questions`,
        values: {
          title: quiz.title,
          topic: quiz.topic,
          level: quiz.level,
          tags: quiz.tags?.join(", ") ?? "",
          items: formatQuizText(quiz.items),
        },
      }));
  }

  if (type === "practice") {
    return content.practice.map((set) => ({
      id: set.id,
      type,
      title: chapterLabel(set.chapter),
      meta: `${set.items.length} question${set.items.length === 1 ? "" : "s"}`,
      values: { chapter: set.chapter, items: formatPyqText(set.items) },
    }));
  }

  return content.pyqs
    .filter((paper) => paper.id)
    .map((paper) => ({
      id: paper.id ?? "",
      type,
      title: paper.title,
      meta: `${paper.source} - ${paper.year}`,
      values: {
        title: paper.title,
        source: paper.source,
        questions: paper.questions,
        year: paper.year,
        fileId: paper.fileId,
      },
    }));
}

// null = the table could not be read.
function AdminCount({ label, value }: { label: string; value: number | null }) {
  return (
    <div className="rounded-xl border border-line bg-white/70 p-4 dark:bg-white/[0.035]">
      <div className="text-2xl font-black text-slate-950 dark:text-white">
        {value ?? <span title="Could not be loaded" aria-label="Could not be loaded">–</span>}
      </div>
      <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">{label}</p>
    </div>
  );
}
