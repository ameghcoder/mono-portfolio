"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A side column that sticks while the page scrolls (desktop only, via the
 * `lg:sticky` class the caller passes). If it fits the screen it sticks at the
 * top. If it's taller, it scrolls with the page until its bottom reaches the
 * bottom of the screen, then sticks there. The page scrolls, not the column, so
 * the column never shows its own scrollbar.
 */
export function StickyColumn({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header ref={ref} className={className} style={{ top }}>
      {children}
    </header>
  );
}
