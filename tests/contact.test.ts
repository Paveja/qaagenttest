import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { handleContact } from "../src/lib/contact-handler";
import { inquiries, openDatabase, type OrbitDatabase } from "../src/lib/database";

let database: OrbitDatabase;
const input = {
  name: "Alex Morgan",
  email: "alex@example.com",
  company: "North Studio",
  plan: "Team",
  message: "We would like to learn about a shared workspace.",
  website: "",
};
function request(body: unknown = input, headers: Record<string, string> = {}) {
  return new Request("https://orbit.example/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://orbit.example", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}
beforeEach(() => {
  database = openDatabase(":memory:");
});
afterEach(() => {
  database.$client.close();
  vi.restoreAllMocks();
});

describe("contact endpoint and real SQLite persistence", () => {
  it("stores a validated inquiry and returns an accurate confirmation", async () => {
    const response = await handleContact(
      request({ ...input, email: "Alex@example.com" }),
      database,
    );
    expect(response.status).toBe(201);
    expect((await response.json()).message).toContain("does not send email");
    const saved = database
      .select()
      .from(inquiries)
      .where(eq(inquiries.email, "alex@example.com"))
      .limit(1)
      .get();
    expect(saved).toMatchObject({
      name: input.name,
      company: input.company,
      plan: "Team",
      message: input.message,
    });
    expect(saved?.id).toBeTruthy();
  });
  it.each([
    { ...input, name: "A" },
    { ...input, email: "not-an-email" },
    { ...input, message: "Short" },
    { ...input, plan: "Administrator" },
    { ...input, website: "spam.example" },
    { ...input, message: "x".repeat(3001) },
  ])("rejects invalid input without saving: %j", async (body) => {
    expect((await handleContact(request(body), database)).status).toBe(400);
    expect(database.select().from(inquiries).limit(1).all()).toHaveLength(0);
  });
  it("returns field-specific validation errors", async () => {
    const response = await handleContact(request({ ...input, email: "bad" }), database);
    expect((await response.json()).fields.email).toHaveLength(1);
  });
  it("rejects malformed JSON", async () => {
    expect((await handleContact(request("{"), database)).status).toBe(400);
  });
  it("rejects non-JSON input", async () => {
    expect(
      (await handleContact(request(input, { "content-type": "text/plain" }), database)).status,
    ).toBe(415);
  });
  it.each(["https://evil.example", "null", "invalid", ""])(
    "blocks untrusted origin %s",
    async (origin) => {
      expect((await handleContact(request(input, { origin }), database)).status).toBe(403);
    },
  );
  it("blocks a cross-site request even with a matching Origin", async () => {
    expect(
      (await handleContact(request(input, { "sec-fetch-site": "cross-site" }), database)).status,
    ).toBe(403);
  });
  it("supports the same-origin forwarded preview hostname", async () => {
    const response = await handleContact(
      request(input, {
        origin: "https://preview.revolte.ai",
        "x-forwarded-host": "preview.revolte.ai",
      }),
      database,
    );
    expect(response.status).toBe(201);
  });
  it("limits body bytes without trusting Content-Length", async () => {
    expect((await handleContact(request("x".repeat(17000)), database)).status).toBe(413);
    expect(
      (await handleContact(request(input, { "content-length": "17000" }), database)).status,
    ).toBe(413);
  });
  it("throttles repeated inquiries and does not write the rejected one", async () => {
    for (let attempt = 0; attempt < 3; attempt++)
      expect((await handleContact(request(), database)).status).toBe(201);
    const blocked = await handleContact(request(), database);
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBe("900");
    expect(database.select().from(inquiries).limit(10).all()).toHaveLength(3);
  });
  it("caps bursts across different email addresses", async () => {
    for (let attempt = 0; attempt < 30; attempt++) {
      expect(
        (
          await handleContact(
            request({ ...input, email: `person${attempt}@example.com` }),
            database,
          )
        ).status,
      ).toBe(201);
    }
    expect((await handleContact(request(), database)).status).toBe(429);
  });
  it("handles storage errors without leaking details", async () => {
    database.$client.exec("DROP TABLE inquiries");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await handleContact(request(), database);
    expect(response.status).toBe(500);
    expect(JSON.stringify(await response.json())).not.toContain("no such table");
    expect(console.error).toHaveBeenCalled();
  });
  it("enforces inquiry identity uniqueness in the database", () => {
    const row = { id: "same-id", ...input, createdAt: Date.now() };
    database.insert(inquiries).values(row).run();
    expect(() => database.insert(inquiries).values(row).run()).toThrow();
  });
});
