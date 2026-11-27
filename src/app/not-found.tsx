import Link from "next/link";
import { buttonClass } from "@/components/ui";
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 p-6 text-center">
      <p className="text-sm font-semibold text-primary">404 · A little off course</p>
      <h1 className="text-3xl font-semibold">Let’s get you back in Orbit.</h1>
      <p className="text-muted-foreground">
        This page doesn’t exist. Your next idea is waiting back home.
      </p>
      <Link href="/" className={buttonClass}>
        Back to home
      </Link>
    </main>
  );
}
