import { ArrowDown, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { CtaLink } from "./ui";
import { WorkspacePreview } from "./workspace-preview";

export function Hero() {
  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="overflow-hidden bg-linear-to-b from-primary-soft via-primary-soft/30 to-background px-6 pt-16 pb-12 sm:pt-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl animate-enter text-center">
          <span
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20
            bg-card/80 px-4 py-2 text-xs font-medium text-primary"
          >
            <Sparkles className="size-3" aria-hidden />
            Less busywork. More possibility.
          </span>
          <h1
            id="hero-heading"
            className="text-balance font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl"
          >
            Big ideas deserve
            <br />
            <span className="text-primary">a little more space.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-7 text-muted-foreground">
            Bring your projects, people, and plans together. Orbit gives your team the clarity to do
            meaningful work, without the chaos.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CtaLink>Find your workspace</CtaLink>
            <Link
              href="#features"
              className="inline-flex min-h-12 items-center gap-2 rounded-control px-6 text-sm font-semibold transition hover:bg-card"
            >
              Explore the features
              <ArrowDown className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            {["Your work, connected", "A calmer way to collaborate", "Built around your team"].map(
              (text) => (
                <span key={text} className="inline-flex items-center gap-2">
                  <Check className="size-3 text-success" aria-hidden />
                  {text}
                </span>
              ),
            )}
          </div>
        </div>
        <div className="animate-enter [animation-delay:100ms]">
          <WorkspacePreview />
        </div>
      </div>
    </section>
  );
}
