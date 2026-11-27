import { Quote, Star } from "lucide-react";
import { SectionHeading } from "./ui";

const stories = [
  {
    quote:
      "Less chasing updates. More time making things we’re proud of. That’s the kind of workday I want for our team.",
    name: "Alex Morgan",
    role: "Design lead",
    initials: "AM",
  },
  {
    quote:
      "A clear plan, the right conversations, and no more wondering who’s doing what. Sometimes simple really is better.",
    name: "Jamie Lee",
    role: "Product manager",
    initials: "JL",
  },
  {
    quote:
      "The best tools get out of your way. I want a workspace that helps us find our rhythm — and then lets us run with it.",
    name: "Morgan Kim",
    role: "Studio founder",
    initials: "MK",
  },
];
export function Testimonials() {
  return (
    <section
      id="testimonials"
      tabIndex={-1}
      aria-label="Testimonials"
      className="mx-auto max-w-6xl px-6 py-24 lg:px-8"
    >
      <SectionHeading
        label="A better kind of workday"
        title="Made for the people behind the projects."
      >
        Three perspectives on what a more connected workspace could feel like.
      </SectionHeading>
      <div className="grid gap-6 md:grid-cols-3">
        {stories.length === 0 && (
          <p role="status" className="text-muted-foreground">
            No stories have been published yet.
          </p>
        )}
        {stories.map((story) => (
          <figure
            key={story.name}
            className="flex flex-col rounded-container border border-border bg-card p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <Quote className="size-8 text-primary/40" aria-hidden />
              <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                Illustrative quote
              </span>
            </div>
            <blockquote className="flex-1 text-pretty text-lg leading-8 font-medium">
              “{story.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-6">
              <span
                className="flex size-12 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary"
                aria-hidden
              >
                {story.initials}
              </span>
              <div>
                <p className="text-sm font-semibold">{story.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">Sample persona · {story.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <Star className="size-4 shrink-0" aria-hidden />
        Sample stories only — these are not real customer endorsements or ratings.
      </p>
    </section>
  );
}
