"use client";
import { useEffect, useState } from "react";
import { sections, type SectionId } from "@/lib/sections";

export function useActiveSection() {
  const [active, setActive] = useState<SectionId>("home");
  useEffect(() => {
    let frame: number | null = null;
    function update() {
      frame = null;
      let current: SectionId = "home";
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 128) current = section.id;
      }
      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
      )
        current = "footer";
      setActive(current);
    }
    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return active;
}
