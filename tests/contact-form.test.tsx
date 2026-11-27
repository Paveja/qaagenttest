// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ContactForm } from "../src/components/contact-form";
import { PlanProvider } from "../src/components/plan-provider";

function fillForm() {
  fireEvent.change(screen.getByLabelText("Full name (required)"), {
    target: { value: "Alex Morgan" },
  });
  fireEvent.change(screen.getByLabelText("Work email (required)"), {
    target: { value: "alex@example.com" },
  });
  fireEvent.change(screen.getByLabelText("How can we help? (required)"), {
    target: { value: "We would like to learn more about the Team plan." },
  });
}
function setup() {
  render(
    <PlanProvider>
      <ContactForm />
    </PlanProvider>,
  );
}
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("contact form", () => {
  it("validates before submitting and focuses a linked error summary", () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));
    const summary = screen.getByRole("alert");
    expect(summary.textContent).toContain("Check the highlighted fields");
    expect(summary.querySelector('a[href="#contact-name"]')).not.toBeNull();
    expect(document.activeElement).toBe(summary);
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("validates fields on blur and keeps the entered value", () => {
    setup();
    const email = screen.getByLabelText("Work email (required)") as HTMLInputElement;
    fireEvent.change(email, { target: { value: "invalid-email" } });
    fireEvent.blur(email);
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Enter an email like name@example.com.")).toBeTruthy();
    expect(email.value).toBe("invalid-email");
  });
  it("shows pending feedback, prevents duplicate submissions, and confirms success", async () => {
    let resolveRequest: (response: Response) => void = () => {};
    const fetcher = vi.fn<typeof fetch>(
      () =>
        new Promise<Response>((resolve) => {
          resolveRequest = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetcher);
    setup();
    fillForm();
    const form = screen.getByRole("form", { name: "Contact sales" });
    fireEvent.submit(form);
    expect(
      (screen.getByRole("button", { name: "Saving inquiry…" }) as HTMLButtonElement).disabled,
    ).toBe(true);
    fireEvent.submit(form);
    expect(fetcher).toHaveBeenCalledTimes(1);
    resolveRequest(
      Response.json(
        { message: "Your inquiry has been saved. This sample site does not send email." },
        { status: 201 },
      ),
    );
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("has been saved"));
    expect((screen.getByLabelText("Full name (required)") as HTMLInputElement).value).toBe("");
    const sent = JSON.parse(fetcher.mock.calls[0]?.[1]?.body as string);
    expect(sent).toMatchObject({ name: "Alex Morgan", email: "alex@example.com" });
  });
  it("shows server errors without clearing the inquiry", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json(
          { error: "Too many inquiries. Please try again in 15 minutes." },
          { status: 429 },
        ),
      ),
    );
    setup();
    fillForm();
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toContain("Too many inquiries"),
    );
    expect((screen.getByLabelText("Full name (required)") as HTMLInputElement).value).toBe(
      "Alex Morgan",
    );
  });
  it("handles a failed connection and allows a retry", async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValueOnce(new TypeError("Network error"))
      .mockResolvedValueOnce(
        Response.json({ message: "Your inquiry has been saved." }, { status: 201 }),
      );
    vi.stubGlobal("fetch", fetcher);
    vi.spyOn(console, "error").mockImplementation(() => {});
    setup();
    fillForm();
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toContain("Check your connection"),
    );
    expect((screen.getByLabelText("Work email (required)") as HTMLInputElement).value).toBe(
      "alex@example.com",
    );
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("has been saved"));
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
