export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-24" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-mist-dark border-t-accent" aria-hidden="true" />
        <span className="text-sm text-charcoal-soft">Loading…</span>
      </div>
    </div>
  );
}
