export default function EnglishLoading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      <div className="h-10 w-2/3 animate-pulse rounded-lg bg-slate-200/70 dark:bg-white/5" />
      <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200/70 dark:bg-white/5" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-xl bg-slate-200/70 dark:bg-white/5" />
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-xl bg-slate-200/70 dark:bg-white/5" />
    </div>
  );
}
