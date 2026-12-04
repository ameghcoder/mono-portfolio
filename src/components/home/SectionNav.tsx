"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** The section whose top has passed a line 40% down the viewport. */
function currentSection(ids: string[]): string {
  const line = window.innerHeight * 0.4;
  let current = ids[0];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) current = id;
  }
  // At the very bottom the last short sections can never reach the line.
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = ids[ids.length - 1];
  }
  return current;
}

/** Desktop-only table of contents for the homepage, with scroll-spy. */
export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const ids = sections.map((s) => s.id);
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(currentSection(ids)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav aria-label="Sections">
      <ul className="space-y-0.5">
        {sections.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-4 py-1.5"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px transition-all duration-300 ease-out",
                    isActive
                      ? "w-14 bg-foreground"
                      : "w-7 bg-muted-foreground/50 group-hover:w-14 group-hover:bg-foreground"
                  )}
                />
                <span
                  className={cn(
                    "font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200",
                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
