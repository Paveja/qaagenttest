import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./ui";
import { sections } from "@/lib/sections";

export function SiteFooter() {
  return (
    <footer id="footer" tabIndex={-1} className="bg-ink px-6 pt-16 pb-8 text-on-ink lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 border-b border-ink-border pb-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <Brand inverse />
            <p className="mt-4 max-w-xs text-sm leading-7 text-ink-muted">
              A little more connected.
              <br />A lot more possible.
            </p>
            <p className="mt-6 text-xs text-ink-muted">A sample SaaS product and website.</p>
          </div>
          <nav aria-label="Footer navigation" className="md:col-span-1 lg:col-span-2">
            <p className="mb-4 text-sm font-semibold">Find your way</p>
            <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
              {sections
                .filter((section) => section.id !== "footer")
                .map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`#${section.id}`}
                      className="inline-flex min-h-11 items-center text-sm text-ink-muted transition hover:text-on-ink"
                    >
                      {section.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Orbit. Sample content, thoughtfully connected.</p>
          <Link
            href="#home"
            className="inline-flex min-h-11 items-center gap-2 self-start hover:text-on-ink"
          >
            Back to the top
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </footer>
  );
}
