import { ArrowDownRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { ContactForm } from "./contact-form";
import { SectionHeading } from "./ui";

export function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-label="Contact us"
      className="border-t border-border bg-primary-soft/40 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-24">
        <div className="lg:pt-8">
          <SectionHeading
            label="Let’s talk"
            title="Your next chapter starts with a conversation."
            centered={false}
          >
            A fresh start, a growing team, or just a good question. Tell us what better work looks
            like for you.
          </SectionHeading>
          <div className="space-y-6">
            {[
              {
                icon: MessageCircle,
                title: "Your goals, front and center",
                text: "Share your team’s needs. Start with a conversation, not a commitment.",
              },
              {
                icon: ShieldCheck,
                title: "No pressure. No payment.",
                text: "Explore the sample plans and record your inquiry without entering payment details.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-container
                  border border-border bg-card text-primary"
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex items-center gap-3 text-sm font-medium text-primary">
            <Check className="size-4" aria-hidden />A little clarity is a good place to start.
            <ArrowDownRight className="ml-auto hidden size-8 lg:block" aria-hidden />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
