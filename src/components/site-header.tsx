"use client";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./ui";
import { sections } from "@/lib/sections";
import { useActiveSection } from "@/hooks/use-active-section";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const toggle = useRef<HTMLButtonElement>(null);
  const container = useRef<HTMLElement>(null);
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 1280px)");
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);
  return (
    <header
      ref={container}
      className="sticky top-0 z-50 border-b border-border/70 bg-card/95 backdrop-blur-md"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-6 lg:px-8">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              aria-current={active === section.id ? "location" : undefined}
              className={`inline-flex min-h-11 items-center border-b-2 text-xs font-medium
                transition-colors hover:text-primary ${
                  active === section.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground"
                }`}
            >
              {section.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="#contact"
            className="hidden min-h-11 items-center gap-2 rounded-control bg-foreground px-4
              text-sm font-semibold text-background transition hover:opacity-85 sm:inline-flex"
          >
            Let’s talk
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="flex size-12 items-center justify-center rounded-control border border-border xl:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-border bg-card px-6 py-4 xl:hidden"
      >
        <div className="grid grid-cols-2 gap-2">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              aria-current={active === section.id ? "location" : undefined}
              className={`flex min-h-12 items-center rounded-control px-4 text-sm font-medium ${
                active === section.id
                  ? "bg-primary-soft text-primary"
                  : "text-muted-foreground hover:bg-muted"
              }`}
              onClick={() => {
                setOpen(false);
                document.getElementById(section.id)?.focus({ preventScroll: true });
              }}
            >
              {section.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
