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
import { LinkList } from "@/components/Row";
import { GROUP_SECTION, projectLinks } from "@/lib/project-links";
import { StatusPill } from "@/components/StatusPill";
import { Section } from "@/components/Section";
import { SectionNav } from "@/components/SectionNav";
import { StickyColumn } from "@/components/StickyColumn";
import { ThemeToggle } from "@/components/ThemeToggle";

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

const navLink =
  "group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:text-foreground";

const textLink =
  "group inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors duration-200 hover:text-foreground";

// Same split as the homepage: the project's identity and a section nav on the
// left (sticky on desktop), the case study on the right.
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

  const links = projectLinks(project);

  const pager = (
    <div className="flex flex-col gap-3">
      <Link href={`/#${home.id}`} className={navLink}>
        <ArrowLeft size={12} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        All {home.label.toLowerCase()}
      </Link>
      <Link href={`/projects/${nextProject.slug}`} className={navLink}>
        Next: {nextProject.title}
        <ArrowRight size={12} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-12 lg:px-16">
      {/* Left column */}
      <StickyColumn className="pt-6 pb-14 lg:sticky lg:flex lg:min-h-dvh lg:w-[38%] lg:shrink-0 lg:self-start lg:flex-col lg:justify-between lg:py-16">
        <div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className={navLink}>
              <ArrowLeft size={12} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-0.5" />
              {PORTFOLIO_DATA.profile.name}
            </Link>
            <ThemeToggle />
          </div>

          <div className="mt-12 space-y-4 lg:mt-14">
            <div className="flex items-center gap-3 flex-wrap">
              {project.status && <StatusPill status={project.status} note={project.statusNote} />}
              <span className="label-mono">{project.type}</span>
            </div>
            <h1 className="text-4xl font-medium tracking-tight text-foreground leading-[1.05] sm:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            {links.length > 0 && <LinkList links={links} className="gap-x-5" />}
          </div>

          <div className="mt-12 hidden lg:block">
            <SectionNav sections={sections} />
          </div>
        </div>

        <div className="mt-12 hidden lg:block">{pager}</div>
      </StickyColumn>

      {/* Right column */}
      <div className="lg:w-[56%] lg:py-16">
        <Section id="overview" label="Overview" desktopHeading className="mb-16 lg:mb-20">
          <div className="space-y-8">
            {project.hackathon && (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-border p-5">
                {[
                  ["Event", project.hackathon.event],
                  ["Format", `${project.hackathon.format} · ${project.hackathon.date}`],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="label-mono">{k}</dt>
                    <dd className="mt-1 text-sm leading-snug text-foreground">{v}</dd>
                  </div>
                ))}
                <div className="col-span-2">
                  <dt className="label-mono">Result</dt>
                  <dd className="mt-1 text-sm leading-snug text-foreground">{project.hackathon.result}</dd>
                </div>
              </dl>
            )}

            {project.metrics && project.metrics.length > 0 && <MetricGrid metrics={project.metrics} />}

            <p className="text-[15px] leading-relaxed text-foreground/85">{fullContent.overview}</p>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <h3 className="label-mono">Challenge</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{fullContent.challenge}</p>
              </div>
              <div className="space-y-2">
                <h3 className="label-mono">Solution</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{fullContent.solution}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="label-mono">Stack</h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] leading-relaxed text-foreground/80">
                {fullContent.tech.join(" · ")}
              </p>
            </div>
          </div>
        </Section>

        {project.video && (
          <Section id="demo" label="Demo" desktopHeading className="mb-16 lg:mb-20">
            <VideoEmbed video={project.video} className="rounded-2xl" sizes="(min-width: 1024px) 680px, 100vw" />
            <a
              href={`https://youtu.be/${project.video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLink} mt-4`}
            >
              Watch on YouTube
              <ArrowUpRight
                size={11}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Section>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <Section id="screens" label="Screens" desktopHeading className="mb-16 lg:mb-20">
            <ScreenshotGallery shots={project.screenshots} />
          </Section>
        )}

        {project.architecture && (
          <Section id="architecture" label="Architecture" desktopHeading className="mb-16 lg:mb-20">
            <ArchitectureViewer
              source={project.architecture}
              title={`${project.slug}: architecture.mmd`}
              caption={
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                  Click to zoom · drag to pan
                </span>
              }
            />
          </Section>
        )}

        {project.decisions && project.decisions.length > 0 && (
          <Section id="decisions" label="Decisions" desktopHeading className="mb-16 lg:mb-20">
            <div className="space-y-2">
              {project.decisions.map((d) => (
                <DecisionRecord key={d.title} decision={d} />
              ))}
            </div>
          </Section>
        )}

        {project.timeline && project.timeline.length > 0 && (
          <Section id="timeline" label="Timeline" desktopHeading className="mb-16 lg:mb-20">
            <Timeline items={project.timeline} />
          </Section>
        )}

        <Section id="impact" label="Impact" desktopHeading className="mb-16 lg:mb-20">
          <ul className="space-y-3">
            {fullContent.impact.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-px shrink-0 font-mono text-muted-foreground">→</span>
                {item}
              </li>
            ))}
          </ul>
        </Section>

        {relatedArticle && (
          <Section id="writing" label="Writing" desktopHeading className="mb-16 lg:mb-20">
            <Link
              href={`/blog/${relatedArticle.slug}`}
              className="group block rounded-2xl border border-border p-5 transition-colors duration-200 hover:border-foreground/30 hover:bg-card/40"
            >
              <span className="label-mono">Related article</span>
              <h3 className="mt-2 font-medium text-foreground">
                {relatedArticle.title}
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="ml-1 inline-block align-[-1px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{relatedArticle.summary}</p>
            </Link>
          </Section>
        )}

        <div className="border-t border-border pt-8 pb-16 lg:hidden">{pager}</div>
      </div>
    </div>
  );
}
