import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-orbit",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Orbit — A little more connected. A lot more possible.",
  description:
    "Bring your projects, people, and plans together. Explore Orbit, a sample team-workspace concept, compare plans, and get in touch.",
  robots: { index: false, follow: true },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="bg-background font-sans text-base text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-control bg-primary p-4 text-primary-foreground
            focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
