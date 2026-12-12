// Tailwind class strings for the English module (Tailwind scans lib/). Blue is
// the English colour; purple is used lightly for antonyms and accents.
// Explicit dark: variants are used so nothing depends on the html.light remaps.

export const ui = {
  eyebrow: "text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300",
  h1: "text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl",
  h2: "text-xl font-bold text-slate-950 dark:text-white",
  h3: "text-base font-bold text-slate-950 dark:text-white",
  body: "text-sm leading-6 text-slate-600 dark:text-gray-300",
  muted: "text-sm text-slate-500 dark:text-gray-400",
  small: "text-xs text-slate-500 dark:text-gray-400",
  card: "card p-5",
  primary:
    "inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold !text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white/[0.03] dark:text-gray-200 dark:hover:text-blue-200",
  chip: "inline-flex items-center rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:text-blue-200",
  chipPurple:
    "inline-flex items-center rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-xs font-medium text-purple-700 dark:text-purple-200",
  chipNeutral:
    "inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-gray-300",
  input:
    "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-slate-950 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:bg-white/[0.04] dark:text-white",
  select:
    "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-slate-950 outline-none transition focus:border-blue-400 dark:bg-[#111827] dark:text-white",
  link: "font-semibold text-blue-700 underline-offset-4 hover:underline dark:text-blue-300",
  hindi: "font-medium text-slate-800 dark:text-gray-100",
  correct: "border-emerald-500/60 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
  wrong: "border-rose-500/60 bg-rose-500/10 text-rose-800 dark:text-rose-200",
};

export const difficultyDot = {
  easy: "bg-slate-300 dark:bg-gray-500",
  medium: "bg-slate-500 dark:bg-gray-300",
  hard: "bg-slate-800 dark:bg-white",
} as const;
