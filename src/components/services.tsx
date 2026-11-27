import { ArrowUpRight, Headphones, Layers3, MoveRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "./ui";

const services = [
  {
    icon: Layers3,
    title: "A workspace that fits",
    text: "Shape your projects around your process. Start simple, then make space for what comes next.",
    detail: "Flexible setup",
  },
  {
    icon: MoveRight,
    title: "A smoother move",
    text: "Map out your move from scattered tools to a shared home, with a little guidance along the way.",
    detail: "Migration planning",
  },
  {
    icon: Headphones,
    title: "A human helping hand",
    text: "Get your people comfortable, build better habits, and turn a new workspace into a team favorite.",
    detail: "Onboarding support",
  },
];
export function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      aria-label="Services"
      className="border-y border-border bg-card px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Our services" title="More than a place to put your work.">
          From your first project to your next chapter, a little support goes a long way.
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-3">
          {services.length === 0 && (
            <p role="status" className="text-muted-foreground">
              Service details are not available yet.
            </p>
          )}
          {services.map(({ icon: Icon, title, text, detail }) => (
            <article
              key={title}
              className="group rounded-container border border-border bg-background p-8
                transition duration-150 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="mb-6 flex size-12 items-center justify-center rounded-container border border-border bg-card text-primary">
                <Icon className="size-6" aria-hidden />
              </span>
              <p className="mb-3 text-xs font-medium text-primary">{detail}</p>
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-4 text-pretty leading-7 text-muted-foreground">{text}</p>
              <Link
                href="#contact"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-primary"
              >
                Let’s talk<span className="sr-only"> about {detail.toLowerCase()}</span>
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
