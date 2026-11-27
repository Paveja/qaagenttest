"use client";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { ContactFeedback } from "./contact-feedback";
import { useContactForm } from "@/hooks/use-contact-form";
import { planNames } from "@/lib/contact-schema";
import { buttonClass, inputClass } from "./ui";
import { FormField } from "./form-field";

const fields = [
  {
    name: "name",
    label: "Full name (required)",
    type: "text",
    autoComplete: "name",
    placeholder: "Alex Morgan",
    max: 100,
  },
  {
    name: "email",
    label: "Work email (required)",
    type: "email",
    autoComplete: "email",
    placeholder: "alex@yourcompany.com",
    max: 254,
  },
  {
    name: "company",
    label: "Company (optional)",
    type: "text",
    autoComplete: "organization",
    placeholder: "Your team or company",
    max: 100,
  },
] as const;
export function ContactForm() {
  const form = useContactForm();
  return (
    <form
      onSubmit={form.submit}
      noValidate
      aria-label="Contact sales"
      aria-busy={form.pending}
      className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8"
    >
      <div>
        <h3 className="text-xl font-semibold">Let’s make space for better work.</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Tell us a little about your team and what you have in mind.
        </p>
      </div>
      <ContactFeedback feedback={form.feedback} errors={form.errors} />
      <fieldset disabled={form.pending} className="space-y-6 disabled:opacity-70">
        <legend className="sr-only">Your inquiry</legend>
        {fields.map((field) => (
          <FormField
            key={field.name}
            name={field.name}
            label={field.label}
            error={form.errors[field.name]}
          >
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={field.max}
              required={field.name !== "company"}
              value={form.values[field.name]}
              onChange={form.change}
              onBlur={() => form.validateField(field.name)}
              aria-invalid={Boolean(form.errors[field.name]?.length)}
              aria-describedby={
                form.errors[field.name]?.length ? `contact-${field.name}-error` : undefined
              }
              placeholder={field.placeholder}
              className={inputClass}
            />
          </FormField>
        ))}
        <FormField name="plan" label="Interested in a plan? (optional)" error={form.errors.plan}>
          <select
            id="contact-plan"
            name="plan"
            value={form.plan}
            onChange={(event) => {
              const selected = event.target.value;
              if (selected === "" || planNames.some((name) => name === selected))
                form.setPlan(selected as typeof form.plan);
            }}
            className={inputClass}
          >
            <option value="">Help me find the right fit</option>
            {planNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField name="message" label="How can we help? (required)" error={form.errors.message}>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={4}
            value={form.values.message}
            onChange={form.change}
            onBlur={() => form.validateField("message")}
            placeholder="Tell us about your team, your plans, or the work you’d like to bring together…"
            aria-invalid={Boolean(form.errors.message?.length)}
            aria-describedby={form.errors.message?.length ? "contact-message-error" : undefined}
            className={`${inputClass} min-h-32 resize-y`}
          />
        </FormField>
        <div className="hidden" aria-hidden>
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            value={form.values.website}
            onChange={form.change}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </fieldset>
      <button type="submit" disabled={form.pending} className={`${buttonClass} w-full`}>
        {form.pending ? (
          <>
            <LoaderCircle className="size-4" aria-hidden />
            Saving inquiry…
          </>
        ) : (
          <>
            Send inquiry
            <ArrowUpRight className="size-4" aria-hidden />
          </>
        )}
      </button>
      <p className="text-xs leading-5 text-muted-foreground">
        Your inquiry is stored in this sample site’s database. No email is sent. Please don’t
        include sensitive information.
      </p>
    </form>
  );
}
