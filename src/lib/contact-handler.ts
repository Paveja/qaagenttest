import { contactSchema, MAX_CONTACT_BYTES } from "./contact-schema";
import { getDatabase, type OrbitDatabase } from "./database";
import { InquiryLimitError, saveInquiry } from "./inquiries";

class RequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host") ||
    new URL(request.url).host;
  try {
    if (
      !origin ||
      new URL(origin).host !== host ||
      !/^https?:$/.test(new URL(origin).protocol) ||
      request.headers.get("sec-fetch-site") === "cross-site"
    ) {
      throw new Error("Invalid origin");
    }
  } catch {
    throw new RequestError("Please send the form from this website.", 403);
  }
}

async function readJson(request: Request): Promise<unknown> {
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_CONTACT_BYTES)) {
    throw new RequestError("Your message is too large.", 413);
  }
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError("Enter your inquiry details.", 400);
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      total += chunk.value.byteLength;
      if (total > MAX_CONTACT_BYTES) {
        await reader.cancel();
        throw new RequestError("Your message is too large.", 413);
      }
      chunks.push(chunk.value);
    }
  } finally {
    reader.releaseLock();
  }
  const buffer = Buffer.concat(chunks);
  try {
    return JSON.parse(buffer.toString("utf8"));
  } catch {
    throw new RequestError("The message could not be read. Please try again.", 400);
  }
}

export async function handleContact(request: Request, database?: OrbitDatabase) {
  try {
    assertSameOrigin(request);
    if (request.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") {
      throw new RequestError("Send your inquiry as JSON.", 415);
    }
    const result = contactSchema.safeParse(await readJson(request));
    if (!result.success) {
      return Response.json(
        { error: "Check the highlighted fields.", fields: result.error.flatten().fieldErrors },
        { status: 400 },
      );
    }
    saveInquiry(database ?? getDatabase(), result.data);
    return Response.json(
      { message: "Your inquiry has been saved. This sample site does not send email." },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof RequestError)
      return Response.json({ error: error.message }, { status: error.status });
    if (error instanceof InquiryLimitError)
      return Response.json(
        { error: error.message },
        { status: 429, headers: { "Retry-After": "900" } },
      );
    console.error(
      "Contact inquiry could not be stored:",
      error instanceof Error ? error.message : "Unknown storage error",
    );
    return Response.json(
      { error: "We couldn't save your inquiry. Your details are still here; please try again." },
      { status: 500 },
    );
  }
}
