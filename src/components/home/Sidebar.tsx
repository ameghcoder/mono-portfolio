import Image from "next/image";
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StickyColumn } from "@/components/StickyColumn";
import { ViewSectionNav, ViewTabs, type View } from "./Views";

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL_ICON = { github: Github, linkedin: Linkedin, twitter: XIcon } as const;

/**
 * Left column: who I am, where to go, and how to reach me. Sticky on desktop
 * so it stays in view while the right column scrolls.
 */
export function Sidebar({ sections }: { sections: Record<View, { id: string; label: string }[]> }) {
  const { name, role, tagline, avatar, resumes, now, email } = PORTFOLIO_DATA.profile;

  return (
    <StickyColumn className="pt-14 pb-16 md:pt-20 lg:sticky lg:flex lg:min-h-dvh lg:w-[42%] lg:shrink-0 lg:self-start lg:flex-col lg:justify-between lg:py-16">
      <div>
        <div className="flex items-start justify-between gap-4">
          <Image
            src={avatar}
            alt={name}
            width={72}
            height={72}
            priority
            className="size-16 rounded-2xl border border-border object-cover"
          />
          <div className="flex items-center gap-1 lg:hidden">
            <ViewTabs />
            <ThemeToggle />
          </div>
        </div>

        <h1 className="mt-6 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          {name}
        </h1>
        <p className="mt-2 text-base text-foreground/90">{role}</p>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{tagline}</p>

        <a
          href={now.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground/60 motion-reduce:hidden" />
            <span className="relative inline-flex size-1.5 rounded-full bg-foreground" />
          </span>
          {now.label}
          <ArrowUpRight
            size={11}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>

        <div className="mt-10 hidden lg:block">
          <ViewSectionNav sections={sections} />
        </div>
      </div>

      <div className="mt-10 space-y-5 lg:pt-8">
        <div className="space-y-2.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Resume
          </p>
          <div className="flex flex-wrap gap-2">
            {resumes.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-3.5 py-2 text-xs text-foreground transition-[border-color,background-color,transform] duration-200 hover:border-foreground/40 hover:bg-card/60 active:scale-[0.97]"
              >
                <FileText size={13} aria-hidden="true" className="text-muted-foreground" />
                {r.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1">
          {PORTFOLIO_DATA.socials.map((s) => {
            const Icon = SOCIAL_ICON[s.icon];
            return (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.icon === "twitter" ? "X" : s.label}
                className="grid size-9 place-items-center rounded-xl text-muted-foreground transition-colors duration-200 hover:bg-card hover:text-foreground"
              >
                <Icon size={17} />
              </a>
            );
          })}
          <a
            href={`mailto:${email}`}
            aria-label="Email"
            className="grid size-9 place-items-center rounded-xl text-muted-foreground transition-colors duration-200 hover:bg-card hover:text-foreground"
          >
            <Mail size={17} />
          </a>
          <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-border lg:block" />
          <ThemeToggle className="hidden lg:inline-flex" />
        </div>
      </div>
    </StickyColumn>
  );
}
