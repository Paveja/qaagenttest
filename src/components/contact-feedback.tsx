"use client";
import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import type { ContactErrors } from "@/lib/contact-schema";

export function ContactFeedback({
  feedback,
  errors,
}: {
  feedback: { kind: string; message: string };
  errors: ContactErrors;
}) {
  const summary = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (feedback.message) summary.current?.focus();
  }, [feedback]);
  if (!feedback.message) return null;
  return (
    <div
      ref={summary}
      tabIndex={-1}
      role={feedback.kind === "error" ? "alert" : "status"}
      className={`rounded-control border p-4 text-sm leading-6 ${
        feedback.kind === "error"
          ? "border-destructive/30 bg-destructive/5 text-destructive"
          : "border-success/30 bg-success-soft text-success"
      }`}
    >
      {feedback.kind === "success" && <CheckCircle2 className="mb-2 size-5" aria-hidden />}
      {feedback.message}
      {feedback.kind === "error" && (
        <ul>
          {Object.entries(errors).map(
            ([name, messages]) =>
              messages?.[0] && (
                <li key={name}>
                  <a
                    href={`#contact-${name}`}
                    className="inline-flex min-h-11 items-center underline"
                  >
                    {messages[0]}
                  </a>
                </li>
              ),
          )}
        </ul>
      )}
    </div>
  );
}
