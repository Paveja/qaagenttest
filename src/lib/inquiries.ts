import { and, count, eq, gte } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { inquiries, type OrbitDatabase } from "./database";
import type { ValidatedContact } from "./contact-schema";

export class InquiryLimitError extends Error {}

export function saveInquiry(database: OrbitDatabase, input: ValidatedContact, now = Date.now()) {
  return database.transaction(
    (transaction) => {
      const recentEmail = transaction
        .select({ total: count() })
        .from(inquiries)
        .where(and(eq(inquiries.email, input.email), gte(inquiries.createdAt, now - 15 * 60_000)))
        .get();
      const recentGlobal = transaction
        .select({ total: count() })
        .from(inquiries)
        .where(gte(inquiries.createdAt, now - 60_000))
        .get();
      if ((recentEmail?.total ?? 0) >= 3 || (recentGlobal?.total ?? 0) >= 30) {
        throw new InquiryLimitError("Too many inquiries. Please try again in 15 minutes.");
      }
      const id = randomUUID();
      transaction
        .insert(inquiries)
        .values({
          id,
          name: input.name,
          email: input.email,
          company: input.company,
          plan: input.plan,
          message: input.message,
          createdAt: now,
        })
        .run();
      return id;
    },
    { behavior: "immediate" },
  );
}
