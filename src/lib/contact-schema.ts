import { z } from "zod";

export const planNames = ["Starter", "Team", "Business"] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name (at least 2 characters).").max(100),
  email: z
    .email("Enter an email like name@example.com.")
    .max(254)
    .transform((email) => email.toLowerCase()),
  company: z.string().trim().max(100, "Use 100 characters or fewer.").default(""),
  plan: z.enum(["", ...planNames]).default(""),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(3000, "Use 3,000 characters or fewer."),
  website: z.string().max(0, "Leave this field empty.").default(""),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ValidatedContact = z.output<typeof contactSchema>;
export type ContactErrors = Partial<Record<keyof ContactInput, string[]>>;
export const MAX_CONTACT_BYTES = 16_384;
