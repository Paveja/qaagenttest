export default function Loading() {
  return (
    <main
      aria-busy="true"
      role="status"
      aria-label="Loading Orbit"
      className="mx-auto flex min-h-screen max-w-4xl flex-col items-center gap-6 px-6 py-24"
    >
      <div className="h-8 w-48 rounded-full bg-muted" />
      <div className="h-24 w-full max-w-lg rounded-container bg-muted" />
      <div className="h-12 w-full max-w-sm rounded-control bg-muted" />
      <div className="mt-8 aspect-video w-full rounded-2xl border border-border bg-card" />
      <span className="sr-only">Loading your page…</span>
    </main>
  );
}
