"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { buttonClass, outlineButtonClass, SectionHeading } from "./ui";
import { useSelectedPlan } from "./plan-provider";
import { pricingPlans } from "@/lib/plans";
const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export function Pricing() {
  const [annual, setAnnual] = useState(false);
  const { setPlan } = useSelectedPlan();
  return (
    <section
      id="pricing"
      tabIndex={-1}
      aria-label="Pricing"
      className="border-y border-border bg-card px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Simple pricing"
          title="A little room to start. Plenty of room to grow."
        >
          Find the fit for your team. Every plan starts with a little more clarity.
        </SectionHeading>
        <div className="mb-12 flex flex-col items-center gap-4">
          <div
            className="inline-flex rounded-container border border-border bg-background p-1"
            role="group"
            aria-label="Billing period"
          >
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`min-h-11 rounded-control px-6 text-sm font-semibold transition ${
                !annual
                  ? "bg-foreground text-background shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`min-h-11 rounded-control px-6 text-sm font-semibold transition ${
                annual
                  ? "bg-foreground text-background shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Yearly<span className="ml-2 text-xs">· Save up to 20%</span>
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Illustrative pricing in USD. No payment or subscription is collected.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3" aria-live="polite">
          {pricingPlans.length === 0 && (
            <p role="status" className="text-muted-foreground">
              No plans are available. Contact us to discuss your needs.
            </p>
          )}
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.featured
                  ? "border-primary bg-primary-soft/50 ring-1 ring-primary"
                  : "border-border bg-background/50"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Room to do more
                </span>
              )}
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
                {plan.description}
              </p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight tabular-nums">
                  {money(annual ? plan.annual : plan.monthly)}
                </span>
                <span className="text-sm text-muted-foreground">/ person / month</span>
              </p>
              <p className="mt-3 min-h-11 text-xs leading-5 text-muted-foreground">
                {plan.monthly === 0
                  ? "Free plan concept. No credit card needed."
                  : annual
                    ? `${money(plan.annual * 12)} per person, billed yearly.`
                    : "Per person, billed monthly."}
              </p>
              <Link
                href="#contact"
                onClick={() => setPlan(plan.name)}
                className={`mt-6 w-full ${plan.featured ? buttonClass : outlineButtonClass}`}
              >
                {plan.cta}
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
              <ul className="mt-8 flex-1 space-y-4 border-t border-border pt-6">
                {plan.features.length === 0 && (
                  <li className="text-sm text-muted-foreground">Contact us for plan details.</li>
                )}
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="size-4 shrink-0 text-primary" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Not sure where you fit?{" "}
          <Link
            href="#contact"
            className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
          >
            Let’s figure it out together.
          </Link>
        </p>
      </div>
    </section>
  );
}
