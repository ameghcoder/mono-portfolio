"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Slim top bar for the blog pages. The homepage and case studies have their
 * own left column with a home link, so this renders nothing there. */
export function SiteHeader() {
  const pathname = usePathname();
  if (pathname === "/" || pathname.startsWith("/projects/")) return null;

  const link =
    "font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:text-foreground";

  return (
    <header className="wide-container flex items-center justify-between gap-4 pt-6">
      <Link href="/" className={cn(link, "group inline-flex items-center gap-2")}>
        <ArrowLeft
          size={12}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        {PORTFOLIO_DATA.profile.name}
      </Link>
      <nav aria-label="Site" className="flex items-center gap-5">
        <Link href="/#projects" className={link}>
          Work
        </Link>
        <Link
          href="/blog"
          aria-current={pathname.startsWith("/blog") ? "page" : undefined}
          className={cn(link, pathname.startsWith("/blog") && "text-foreground")}
        >
          Writing
        </Link>
        <ThemeToggle className="-mr-2" />
      </nav>
    </header>
  );
}
