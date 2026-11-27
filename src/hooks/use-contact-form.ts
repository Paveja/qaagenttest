"use client";
import { useState, type FormEvent, type ChangeEvent } from "react";
import { z } from "zod";
import { contactSchema, type ContactErrors, type ContactInput } from "@/lib/contact-schema";
import { useSelectedPlan } from "@/components/plan-provider";

const emptyValues = { name: "", email: "", company: "", message: "", website: "" };
const responseSchema = z.object({
  message: z.string().optional(),
  error: z.string().optional(),
  fields: z.record(z.string(), z.array(z.string())).optional(),
});
export function useContactForm() {
  const { plan, setPlan } = useSelectedPlan();
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState({ kind: "", message: "" });
  function change(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (feedback.kind === "success") setFeedback({ kind: "", message: "" });
  }
  function validateField(field: keyof ContactInput) {
    const parsed = contactSchema.safeParse({ ...values, plan });
    const fieldErrors = parsed.success ? undefined : parsed.error.flatten().fieldErrors[field];
    setErrors((current) => ({ ...current, [field]: fieldErrors }));
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const result = contactSchema.safeParse({ ...values, plan });
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setFeedback({ kind: "error", message: "Check the highlighted fields and try again." });
      return;
    }
    setPending(true);
    setFeedback({ kind: "", message: "" });
    setErrors({});
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
        signal: controller.signal,
      });
      const body = responseSchema.parse(await response.json());
      if (!response.ok) {
        setErrors(body.fields ?? {});
        setFeedback({
          kind: "error",
          message: body.error ?? "We couldn't save your inquiry. Please try again.",
        });
        return;
      }
      setFeedback({ kind: "success", message: body.message ?? "Your inquiry has been saved." });
      setValues(emptyValues);
      setPlan("");
    } catch (error) {
      console.error(
        "Contact submission failed:",
        error instanceof Error ? error.name : "Network error",
      );
      setFeedback({
        kind: "error",
        message:
          "We couldn't confirm your inquiry. Check your connection and try again; your details are still here.",
      });
    } finally {
      clearTimeout(timeout);
      setPending(false);
    }
  }
  return { values, plan, setPlan, errors, pending, feedback, change, validateField, submit };
}
