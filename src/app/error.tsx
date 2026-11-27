"use client";
import { useEffect } from "react";
import { buttonClass } from "@/components/ui";
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Orbit page failed to load:", error.digest ?? error.name);
  }, [error]);
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-3xl font-semibold">A small detour.</h1>
      <p className="text-muted-foreground">We couldn’t load this page. Give it another try.</p>
      <button type="button" className={buttonClass} onClick={reset}>
        Try again
      </button>
    </main>
  );
}
