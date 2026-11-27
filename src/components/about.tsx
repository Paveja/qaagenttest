import { ArrowUpRight, Compass, HeartHandshake, Lightbulb } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "./ui";

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-label="About us"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8"
    >
      <div>
        <SectionHeading
          label="About us"
          title="Work is better when it all comes together."
          centered={false}
        >
          Somewhere between the scattered tabs and endless status updates, the good stuff gets lost.
          We think there’s a better way.
        </SectionHeading>
        <p className="-mt-6 max-w-lg leading-7 text-muted-foreground">
          Orbit is a concept for a more thoughtful workspace. One place to turn a spark of an idea
          into a shared plan — and give everyone room to do their best work.
        </p>
        <Link
          href="#how-it-works"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          See how it comes together
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
      <div className="relative rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
        <div className="mb-8 flex items-center gap-3 border-b border-border pb-6">
          <span className="flex size-12 items-center justify-center rounded-container bg-primary-soft text-primary">
            <Compass aria-hidden />
          </span>
          <p className="text-lg font-semibold">A little intention. A lot of possibility.</p>
        </div>
        <div className="space-y-8">
          {[
            {
              icon: Lightbulb,
              title: "Clarity over complexity",
              text: "Less figuring out the tool. More figuring out what’s next.",
            },
            {
              icon: HeartHandshake,
              title: "People before processes",
              text: "A workspace that fits the way your team actually works.",
            },
            {
              icon: Compass,
              title: "Progress with purpose",
              text: "Stay close to the bigger picture, one small win at a time.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-pretty text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
