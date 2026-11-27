"use client";
import { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { SectionHeading } from "./ui";

const questions = [
  {
    id: "what",
    question: "What is Orbit, exactly?",
    answer:
      "Orbit is a sample team-workspace product concept. This website demonstrates a complete " +
      "marketing experience, including plan selection and a working inquiry form. The workspace " +
      "shown above is an illustration, not a live project-management application.",
  },
  {
    id: "team",
    question: "Who is Orbit designed for?",
    answer:
      "The concept is designed for small teams, creative studios, and growing businesses that " +
      "want to keep projects, conversations, and plans together. The sample plans show how the " +
      "offering could grow with a team.",
  },
  {
    id: "start",
    question: "Can I start using the workspace today?",
    answer:
      "Not yet. This is a sample marketing site, so no SaaS account is created. You can explore " +
      "all the sections, compare illustrative plans, and submit an inquiry through the form below.",
  },
  {
    id: "billing",
    question: "How does the pricing work?",
    answer:
      "The displayed prices are sample per-person rates in USD. The yearly option shows the " +
      "monthly equivalent and the full annual amount per person. Choosing a plan fills the plan " +
      "field in the contact form; it does not start a subscription or charge you.",
  },
  {
    id: "move",
    question: "Can you help us move from another tool?",
    answer:
      "Migration planning and guided onboarding are part of the sample service offering. Tell us " +
      "about your current tools and team in the contact form to record your requirements. " +
      "No import or third-party integration runs on this website.",
  },
  {
    id: "data",
    question: "What happens when I send an inquiry?",
    answer:
      "Your validated inquiry is saved in this website’s database. It is not emailed and there " +
      "is no public inquiry list. Because this is a sample site, avoid entering sensitive or " +
      "confidential information.",
  },
];
export function Faq() {
  const [expanded, setExpanded] = useState<string[]>([]);
  function toggle(id: string) {
    setExpanded((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }
  return (
    <section
      id="faq"
      tabIndex={-1}
      aria-label="Frequently asked questions"
      className="mx-auto grid max-w-6xl gap-8 px-6 py-24 lg:grid-cols-3 lg:gap-16 lg:px-8"
    >
      <div>
        <SectionHeading
          label="A little clarity"
          title="Good questions. Straight answers."
          centered={false}
        >
          A few things you might be wondering.
        </SectionHeading>
        <p className="text-sm text-muted-foreground">
          Still curious?{" "}
          <Link
            href="#contact"
            className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
          >
            Let’s talk.
          </Link>
        </p>
      </div>
      <div className="border-t border-border lg:col-span-2">
        {questions.length === 0 && (
          <p role="status" className="py-6 text-muted-foreground">
            No FAQs have been published yet. Contact us with your questions.
          </p>
        )}
        {questions.map((item) => {
          const open = expanded.includes(item.id);
          return (
            <div key={item.id} className="border-b border-border">
              <h3>
                <button
                  id={`faq-question-${item.id}`}
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex min-h-16 w-full items-center justify-between gap-6 py-6
                    text-left font-semibold transition hover:text-primary"
                >
                  {item.question}
                  {open ? (
                    <Minus className="size-5 shrink-0 text-primary" aria-hidden />
                  ) : (
                    <Plus className="size-5 shrink-0 text-muted-foreground" aria-hidden />
                  )}
                </button>
              </h3>
              <div
                id={`faq-answer-${item.id}`}
                role="region"
                aria-labelledby={`faq-question-${item.id}`}
                hidden={!open}
                className="pr-8 pb-6 leading-7 text-muted-foreground"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
