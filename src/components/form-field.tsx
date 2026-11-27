import type { ReactNode } from "react";
export function FormField({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string[];
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error?.[0] && (
        <p id={`contact-${name}-error`} className="mt-2 text-sm text-destructive">
          {error[0]}
        </p>
      )}
    </div>
  );
}
