import {
  ArrowUpRight,
  CircleCheck,
  Columns3,
  FolderClosed,
  LayoutGrid,
  MessageSquare,
  Orbit,
  Sparkles,
} from "lucide-react";

import { WorkspaceBoard } from "./workspace-board";

export function WorkspacePreview() {
  return (
    <figure className="relative mx-auto max-w-5xl text-left">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card ring-8 ring-card/50">
        <div className="flex h-12 items-center justify-between border-b border-border bg-background px-4">
          <div className="flex gap-2" aria-hidden>
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </div>
          <span className="text-xs text-muted-foreground">
            Your team’s next big thing, in one place.
          </span>
          <span className="size-4" />
        </div>
        <div className="flex">
          <aside
            aria-label="Illustrated workspace sidebar"
            className="hidden w-48 shrink-0 border-r border-border bg-background/70 p-4 md:block"
          >
            <div className="mb-8 flex items-center gap-2 font-semibold">
              <span className="flex size-8 items-center justify-center rounded-control bg-primary text-primary-foreground">
                <Orbit className="size-5" aria-hidden />
              </span>
              Studio workspace
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p className="flex items-center gap-2 rounded-control bg-primary-soft p-3 font-medium text-primary">
                <LayoutGrid className="size-4" aria-hidden />
                Overview
              </p>
              <p className="flex items-center gap-2 p-3">
                <FolderClosed className="size-4" aria-hidden />
                Projects
              </p>
              <p className="flex items-center gap-2 p-3">
                <MessageSquare className="size-4" aria-hidden />
                Team updates
              </p>
              <p className="mt-8 px-3 text-xs font-semibold tracking-wide">WORKSPACE</p>
              <p className="flex items-center gap-2 p-3">
                <span className="size-2 rounded-full bg-primary" />
                Website launch
              </p>
              <p className="flex items-center gap-2 p-3">
                <span className="size-2 rounded-full bg-success" />
                Brand refresh
              </p>
            </div>
          </aside>
          <div className="min-w-0 flex-1 p-4 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs text-muted-foreground">Projects / Website launch</p>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Good work starts here{" "}
                  <Sparkles className="inline size-5 text-primary" aria-hidden />
                </h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  One team. A shared direction. Room to do your best work.
                </p>
              </div>
              <div className="hidden shrink-0 -space-x-2 sm:flex" aria-hidden>
                {["AM", "JL", "MK"].map((name) => (
                  <span
                    key={name}
                    className="flex size-8 items-center justify-center rounded-full border-2
                      border-card bg-primary-soft text-xs font-semibold text-primary"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 mb-4 flex items-center gap-6 border-b border-border text-xs">
              <span className="flex items-center gap-2 border-b-2 border-primary pb-3 font-medium text-primary">
                <Columns3 className="size-4" aria-hidden />
                Board
              </span>
              <span className="pb-3 text-muted-foreground">A little clarity goes a long way.</span>
            </div>
            <WorkspaceBoard />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <CircleCheck className="size-4 text-success" aria-hidden />A clear plan for
                everyone.
              </span>
              <span className="flex items-center gap-1 text-primary">
                <Sparkles className="size-3" aria-hidden />A little more in sync
                <ArrowUpRight className="size-3" aria-hidden />
              </span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-6 text-center text-xs text-muted-foreground">
        Illustrative workspace with sample data. Orbit is a sample product, not a live SaaS
        application.
      </figcaption>
    </figure>
  );
}
