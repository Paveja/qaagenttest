import { Check, FolderPlus, MousePointer2, Users } from "lucide-react";
import { SectionHeading } from "./ui";

const steps = [
  {
    number: "01",
    icon: FolderPlus,
    title: "Make a little space",
    text: "Start with a workspace. Add your first project, pick a template, and make it your own.",
    note: "A fresh start, without the blank-page feeling.",
  },
  {
    number: "02",
    icon: Users,
    title: "Bring your people",
    text: "Invite your team, share the plan, and give everyone a clear place to start.",
    note: "Good things happen when everyone’s included.",
  },
  {
    number: "03",
    icon: MousePointer2,
    title: "Find your flow",
    text: "Turn ideas into action. Keep the conversation close and celebrate the small wins together.",
    note: "Less managing work. More making it happen.",
  },
];
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      tabIndex={-1}
      aria-label="How it works"
      className="bg-ink px-6 py-24 text-on-ink lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="[&_h2]:text-on-ink [&_p]:text-ink-muted">
          <SectionHeading
            label="How it works"
            title="From “where do we start?” to “look what we did.”"
          >
            A simple path from scattered work to shared momentum.
          </SectionHeading>
        </div>
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.length === 0 && (
            <li role="status" className="text-ink-muted">
              Getting-started steps are not available yet.
            </li>
          )}
          {steps.map(({ number, icon: Icon, title, text, note }) => (
            <li key={number} className="relative border-t border-ink-border pt-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-heading text-4xl font-medium text-ink-muted/60">
                  {number}
                </span>
                <span className="flex size-12 items-center justify-center rounded-container border border-ink-border">
                  <Icon className="size-5 text-ink-muted" aria-hidden />
                </span>
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-4 leading-7 text-ink-muted">{text}</p>
              <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-ink-muted">
                <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                {note}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-12 border-t border-ink-border pt-6 text-center text-xs text-ink-muted">
          This describes the sample product concept. Use the contact form below to explore a plan;
          no account is created.
        </p>
      </div>
    </section>
  );
}
