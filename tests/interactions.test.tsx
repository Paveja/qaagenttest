// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import HomePage from "../src/app/page";
import { Faq } from "../src/components/faq";
import { Pricing } from "../src/components/pricing";
import { PlanProvider } from "../src/components/plan-provider";
import { pricingPlans } from "../src/lib/plans";
import { sections } from "../src/lib/sections";

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
    setTimeout(() => callback(0), 0),
  );
  vi.stubGlobal("cancelAnimationFrame", (handle: ReturnType<typeof setTimeout>) =>
    clearTimeout(handle),
  );
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("single-page interactions", () => {
  it("renders all requested sections and gives every in-page link a real target", () => {
    const { container } = render(<HomePage />);
    for (const section of sections)
      expect(container.querySelector(`#${section.id}`)).not.toBeNull();
    for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      expect(container.querySelector(link.getAttribute("href")!)).not.toBeNull();
    }
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Big ideas deserve");
  });
  it("opens the mobile menu, closes on Escape, and returns focus", () => {
    render(<HomePage />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
  });
  it("closes the mobile menu when a section is selected", () => {
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const menu = screen.getByRole("navigation", { name: "Mobile navigation" });
    fireEvent.click(within(menu).getByRole("link", { name: "About" }));
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe(
      "false",
    );
    expect(document.activeElement?.id).toBe("about");
  });
  it("highlights the current section when the scroll position changes", async () => {
    const { container } = render(<HomePage />);
    let scrollOffset = 0;
    sections.forEach((section, index) => {
      const element = container.querySelector(`#${section.id}`)!;
      vi.spyOn(element, "getBoundingClientRect").mockImplementation(
        () => ({ top: index * 1000 - scrollOffset }) as DOMRect,
      );
    });
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    await waitFor(() =>
      expect(
        within(navigation).getByRole("link", { name: "Home" }).getAttribute("aria-current"),
      ).toBe("location"),
    );
    scrollOffset = 4000;
    fireEvent.scroll(window);
    await waitFor(() =>
      expect(
        within(navigation).getByRole("link", { name: "How it works" }).getAttribute("aria-current"),
      ).toBe("location"),
    );
    expect(
      within(navigation).getByRole("link", { name: "Home" }).getAttribute("aria-current"),
    ).toBeNull();
  });
  it("expands and collapses FAQ answers with accurate state", () => {
    render(<Faq />);
    const question = screen.getByRole("button", { name: "What is Orbit, exactly?" });
    const answer = document.getElementById(question.getAttribute("aria-controls")!)!;
    expect(answer.hidden).toBe(true);
    fireEvent.click(question);
    expect(question.getAttribute("aria-expanded")).toBe("true");
    expect(answer.hidden).toBe(false);
    fireEvent.click(question);
    expect(answer.hidden).toBe(true);
  });
  it("shows an accessible empty state when no pricing plans are published", () => {
    const originalPlans = pricingPlans.splice(0);
    try {
      render(
        <PlanProvider>
          <Pricing />
        </PlanProvider>,
      );
      expect(screen.getByRole("status").textContent).toContain("No plans are available");
      expect(screen.queryByRole("link", { name: "Explore Team" })).toBeNull();
    } finally {
      pricingPlans.push(...originalPlans);
    }
  });
  it("switches billing amounts and selects a plan in the inquiry form", () => {
    render(<HomePage />);
    const pricing = document.getElementById("pricing")!;
    expect(within(pricing).getByText("$15")).toBeTruthy();
    const yearly = screen.getByRole("button", { name: /Yearly/ });
    fireEvent.click(yearly);
    expect(yearly.getAttribute("aria-pressed")).toBe("true");
    expect(within(pricing).getByText("$12")).toBeTruthy();
    expect(within(pricing).getByText("$144 per person, billed yearly.")).toBeTruthy();
    fireEvent.click(screen.getByRole("link", { name: "Explore Team" }));
    expect(
      (screen.getByLabelText("Interested in a plan? (optional)") as HTMLSelectElement).value,
    ).toBe("Team");
    fireEvent.click(screen.getByRole("button", { name: "Monthly" }));
    expect(within(pricing).getByText("$15")).toBeTruthy();
  });
});
