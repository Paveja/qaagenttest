import { BellRing, Check, Layers3, MessageCircle, Workflow } from "lucide-react";
import { CtaLink, SectionHeading } from "./ui";

const features = [
  {
    icon: Layers3,
    title: "Big-picture planning. Small-step progress.",
    text: "Give every idea a home and every next step an owner. Flexible project boards keep the whole team moving in the same direction.",
    points: ["Visual project boards", "Clear owners and due dates"],
    wide: true,
  },
  {
    icon: MessageCircle,
    title: "Conversations with context.",
    text: "Keep the why right next to the what. Share a thought, leave feedback, and get on the same page without another meeting.",
    points: ["Project discussions", "Feedback in one place"],
    wide: false,
  },
  {
    icon: Workflow,
    title: "Make room for the work you love.",
    text: "Create repeatable workflows for the things you do often, so you can spend your energy on the things only you can do.",
    points: ["Reusable project templates", "Repeatable team routines"],
    wide: false,
  },
  {
    icon: BellRing,
    title: "In the loop. Not in the weeds.",
    text: "See what’s moving, what needs a hand, and what’s coming next. Thoughtful updates turn a busy day into a clear plan.",
    points: ["Shared team updates", "A focused view of priorities"],
    wide: true,
  },
];
export function Features() {
  return (
    <section
      id="features"
      tabIndex={-1}
      aria-label="Features"
      className="mx-auto max-w-6xl px-6 py-24 lg:px-8"
    >
      <SectionHeading
        label="Thoughtfully connected"
        title="Everything you need. Nothing in your way."
      >
        A home for the details. Space for the big picture. And a team that’s always on the same
        page.
      </SectionHeading>
      <div className="grid gap-6 md:grid-cols-2">
        {features.length === 0 && (
          <p role="status" className="text-muted-foreground">
            Feature details are not available yet.
          </p>
        )}
        {features.map(({ icon: Icon, title, text, points, wide }) => (
          <article
            key={title}
            className={`relative overflow-hidden rounded-2xl border border-border p-8 sm:p-12 ${
              wide ? "bg-primary-soft/60" : "bg-card"
            }`}
          >
            <Icon className="mb-8 size-8 text-primary" strokeWidth={1.5} aria-hidden />
            <h3 className="max-w-sm text-balance text-2xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-4 max-w-md text-pretty leading-7 text-muted-foreground">{text}</p>
            <ul className="mt-6 space-y-3">
              {points.length === 0 && (
                <li className="text-sm text-muted-foreground">More details coming soon.</li>
              )}
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-medium">
                  <Check className="size-4 text-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-12 text-center">
        <CtaLink href="#pricing">Find your fit</CtaLink>
      </div>
    </section>
  );
}
