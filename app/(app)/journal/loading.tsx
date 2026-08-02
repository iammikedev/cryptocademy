export default function JournalLoading() {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading journal">
      <div className="space-y-3">
        <div className="h-3 w-28 rounded bg-muted" />
        <div className="h-10 w-80 max-w-full rounded-lg bg-muted" />
        <div className="h-4 w-96 max-w-full rounded bg-muted" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-24 rounded-2xl border border-border bg-card/60" />
        ))}
      </div>
      <div className="h-72 rounded-2xl border border-border bg-card/60" />
    </div>
  );
}
