import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { OutLink } from "@/lib/project-links";
import { cn } from "@/lib/utils";

/**
 * One entry in a homepage list: a small meta column (date, status) and the
 * content. When `href` is set the title becomes a stretched link over the
 * whole row; the external links sit above it so each stays clickable.
 * On desktop, hovering a row dims its siblings (see `group/list` on the <ol>).
 */
export function Row({
  meta,
  title,
  href,
  subtitle,
  children,
  links,
  tags,
}: {
  meta?: React.ReactNode;
  title: string;
  href?: string;
  subtitle?: string;
  children?: React.ReactNode;
  links?: OutLink[];
  tags?: string[];
}) {
  const external = href?.startsWith("http");

  return (
    <li className="group relative isolate grid gap-2 sm:grid-cols-8 sm:gap-6 transition-opacity duration-300 lg:group-hover/list:opacity-50 lg:hover:!opacity-100">
      {href && (
        <span
          aria-hidden="true"
          className="absolute -inset-x-4 -inset-y-4 -z-10 hidden rounded-2xl border border-transparent transition-colors duration-300 lg:block lg:group-hover:border-border lg:group-hover:bg-card/40"
        />
      )}

      <div className="pt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:col-span-2">
        {meta}
      </div>

      <div className="sm:col-span-6 space-y-2">
        <h3 className="font-medium leading-snug text-foreground">
          {href ? (
            <Link
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="after:absolute after:-inset-x-4 after:-inset-y-4 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-1 focus-visible:after:ring-ring"
            >
              {title}
              {subtitle && <span className="text-muted-foreground font-normal"> · {subtitle}</span>}
              {/* Inline, not flex: when a long title wraps, the arrow stays
                  after the last word instead of jumping to the right edge. */}
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="ml-1 inline-block align-[-1px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          ) : (
            <>
              {title}
              {subtitle && <span className="text-muted-foreground font-normal"> · {subtitle}</span>}
            </>
          )}
        </h3>

        {children && <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>}

        {tags && tags.length > 0 && (
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground/80">
            {tags.join(" · ")}
          </p>
        )}

        {links && links.length > 0 && <LinkList links={links} className="relative z-10" />}
      </div>
    </li>
  );
}

export function LinkList({ links, className }: { links: OutLink[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1.5 pt-0.5", className)}>
      {links.map((l) => (
        <li key={l.href + l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-0.5 text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-foreground hover:decoration-foreground"
          >
            {l.label}
            <ArrowUpRight
              size={11}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** List wrapper that turns on the sibling-dimming hover. */
export function RowList({ children }: { children: React.ReactNode }) {
  return <ol className="group/list space-y-12">{children}</ol>;
}
