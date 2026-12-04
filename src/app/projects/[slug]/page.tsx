import { PORTFOLIO_DATA } from "@/data/portfolio";
import { getPostBySlug } from "@/lib/blog";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { ArchitectureViewer } from "@/components/ArchitectureViewer";
import { DecisionRecord } from "@/components/projects/DecisionRecord";
import { MetricGrid } from "@/components/projects/MetricGrid";
import { ScreenshotGallery } from "@/components/projects/ScreenshotGallery";
import { Timeline } from "@/components/projects/Timeline";
import { VideoEmbed } from "@/components/projects/VideoEmbed";
import { LinkList } from "@/components/home/Row";
import { GROUP_SECTION, projectLinks } from "@/lib/project-links";
import { StatusPill } from "@/components/StatusPill";

export async function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);
  if (!project) return {};
  const cover = project.video?.poster ?? project.screenshots?.[0];
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      ...(cover && {
        images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
      }),
    },
  };
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="section-index">[{index}]</span>
      <span className="label-mono">{label}</span>
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { fullContent } = project;
  const relatedArticle = project.relatedArticleSlug
    ? getPostBySlug(project.relatedArticleSlug)
    : undefined;

  // "Next" walks the projects in homepage order, wrapping at the end.
  const all = PORTFOLIO_DATA.projects;
  const nextProject = all[(all.findIndex((p) => p.slug === project.slug) + 1) % all.length];
  const home = GROUP_SECTION[project.group];

  const sections = [
    { id: "overview", label: "Overview" },
    ...(project.video ? [{ id: "demo", label: "Demo" }] : []),
    ...(project.screenshots?.length ? [{ id: "screens", label: "Screens" }] : []),
    ...(project.architecture ? [{ id: "architecture", label: "Architecture" }] : []),
    ...(project.decisions?.length ? [{ id: "decisions", label: "Decisions" }] : []),
    ...(project.timeline?.length ? [{ id: "timeline", label: "Timeline" }] : []),
    { id: "impact", label: "Impact" },
    ...(relatedArticle ? [{ id: "writing", label: "Writing" }] : []),
  ];
  // Section numbers follow the sections that actually render — no gaps.
  const indexOf = (id: string) =>
    String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");

  const links = projectLinks(project);

  return (
    <div className="max-container pt-14 pb-16 space-y-14">
      {/* Header */}
      <header className="space-y-5">
        <div className="flex items-center gap-3 flex-wrap">
          {project.status && <StatusPill status={project.status} note={project.statusNote} />}
          <span className="label-mono">{project.type}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.05]">
          {project.title}
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
          {project.description}
        </p>
        {links.length > 0 && <LinkList links={links} className="gap-x-5 text-sm" />}

        {project.hackathon && (
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 rounded-2xl border border-border p-5">
            {[
              ["Event", project.hackathon.event],
              ["Format", project.hackathon.format],
              ["When", project.hackathon.date],
              ["Result", project.hackathon.result],
            ].map(([k, v]) => (
              <div key={k} className={k === "Result" || k === "Event" ? "col-span-2 sm:col-span-1" : ""}>
                <dt className="label-mono">{k}</dt>
                <dd className="mt-1 text-sm text-foreground leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      {project.metrics && project.metrics.length > 0 && <MetricGrid metrics={project.metrics} />}

      {/* Contextual nav — only sections that exist */}
      <nav
        aria-label="Sections"
        className="sticky top-3 z-30 flex gap-1 p-1.5 overflow-x-auto [scrollbar-width:none] rounded-2xl border border-border bg-background/85 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="shrink-0 px-3 py-1.5 rounded-xl hover:text-foreground hover:bg-card transition-colors duration-200"
          >
            {s.label}
          </a>
        ))}
      </nav>

      <div className="space-y-14">
        {/* Overview */}
        <section id="overview" className="space-y-4 scroll-mt-24">
          <SectionLabel index={indexOf("overview")} label="Overview" />
          <p className="text-base text-foreground leading-relaxed opacity-80">
            {fullContent.overview}
          </p>

          <div className="grid md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-2">
              <span className="label-mono">Challenge</span>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {fullContent.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <span className="label-mono">Solution</span>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {fullContent.solution}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <span className="label-mono">Stack</span>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] leading-relaxed text-foreground/80">
              {fullContent.tech.join(" · ")}
            </p>
          </div>
        </section>

        {/* Demo */}
        {project.video && (
          <section id="demo" className="space-y-4 scroll-mt-24">
            <SectionLabel index={indexOf("demo")} label="Demo" />
            <VideoEmbed video={project.video} className="rounded-2xl" />
            <a
              href={`https://youtu.be/${project.video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 px-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Watch on YouTube
              <ArrowUpRight
                size={11}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </section>
        )}

        {/* Screens */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section id="screens" className="space-y-4 scroll-mt-24">
            <SectionLabel index={indexOf("screens")} label="Screens" />
            <ScreenshotGallery shots={project.screenshots} />
          </section>
        )}

        {/* Architecture */}
        {project.architecture && (
          <section id="architecture" className="space-y-4 scroll-mt-24">
            <SectionLabel index={indexOf("architecture")} label="Architecture" />
            <ArchitectureViewer
              source={project.architecture}
              title={`${project.slug} — architecture.mmd`}
              caption={
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                  Click to zoom · drag to pan
                </span>
              }
            />
          </section>
        )}

        {/* Decisions */}
        {project.decisions && project.decisions.length > 0 && (
          <section id="decisions" className="space-y-4 scroll-mt-24">
            <SectionLabel index={indexOf("decisions")} label="Decisions" />
            <div className="space-y-2">
              {project.decisions.map((d) => (
                <DecisionRecord key={d.title} decision={d} />
              ))}
            </div>
          </section>
        )}

        {/* Timeline */}
        {project.timeline && project.timeline.length > 0 && (
          <section id="timeline" className="space-y-4 scroll-mt-24">
            <SectionLabel index={indexOf("timeline")} label="Timeline" />
            <Timeline items={project.timeline} />
          </section>
        )}

        {/* Impact */}
        <section id="impact" className="space-y-5 scroll-mt-24">
          <SectionLabel index={indexOf("impact")} label="Impact" />
          <ul className="space-y-3">
            {fullContent.impact.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-foreground leading-relaxed"
              >
                <span className="text-highlight shrink-0 font-mono mt-0.5">→</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Related writing */}
        {relatedArticle && (
          <section id="writing" className="space-y-4 scroll-mt-24">
            <SectionLabel index={indexOf("writing")} label="Writing" />
            <Link
              href={`/blog/${relatedArticle.slug}`}
              className="group block rounded-2xl border border-border p-5 transition-colors duration-200 hover:border-foreground/30 hover:bg-card/40"
            >
              <span className="label-mono inline-flex items-center gap-1">
                Related article
                <ArrowUpRight
                  size={11}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
              <h3 className="text-base font-medium text-foreground mt-2 group-hover:text-highlight transition-colors duration-200">
                {relatedArticle.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                {relatedArticle.summary}
              </p>
            </Link>
          </section>
        )}
      </div>

      {/* Footer nav */}
      <div className="pt-6 border-t border-border flex items-center justify-between gap-4">
        <Link
          href={`/#${home.id}`}
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <ArrowLeft size={12} className="transition-transform duration-200 group-hover:-translate-x-1" />
          All {home.label.toLowerCase()}
        </Link>

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Next: {nextProject.title}
            <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}
