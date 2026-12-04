import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { getAllPostMeta, formatDate } from "@/lib/blog";
import { getContributions } from "@/lib/github";
import { projectLinks } from "@/lib/project-links";
import { Sidebar } from "@/components/home/Sidebar";
import { Section } from "@/components/home/Section";
import { Row, RowList } from "@/components/home/Row";
import { Creative } from "@/components/home/Creative";
import { ContributionGraph } from "@/components/ContributionGraph";
import { Footer } from "@/components/Footer";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "open-source", label: "Open source" },
  { id: "creative", label: "Creative" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

function projectMeta(p: Project) {
  if (p.hackathon) return `${p.hackathon.date} · ${p.hackathon.format}`;
  if (p.status) return p.statusNote ? `${p.status} · ${p.statusNote}` : p.status;
  return p.stat;
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <Row
      meta={projectMeta(project)}
      title={project.title}
      href={`/projects/${project.slug}`}
      links={projectLinks(project)}
      tags={project.tags}
    >
      <p>{project.description}</p>
      {project.hackathon && (
        <p className="mt-2 text-foreground">
          {project.hackathon.event}: {project.hackathon.result}
        </p>
      )}
      {project.group !== "hackathon" && project.status && project.stat && (
        <p className="mt-2 text-foreground">{project.stat}</p>
      )}
    </Row>
  );
}

const inlineLink =
  "text-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:decoration-foreground";

// Split layout: who I am on the left (sticky on desktop), the work on the
// right. Order follows what a hiring reader checks first.
export default async function Home() {
  const { profile, about, stack, experience, projects } = PORTFOLIO_DATA;
  const byGroup = (g: Project["group"]) => projects.filter((p) => p.group === g);
  const posts = getAllPostMeta().slice(0, 4);
  const contributions = await getContributions(profile.githubUser);

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-8 lg:px-16">
      <Sidebar sections={SECTIONS} />

      <div className="lg:w-[54%] lg:py-20">
        <Section id="about" label="About">
          <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            {about.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.1em] leading-relaxed text-muted-foreground/80">
            {stack.join(" · ")}
          </p>
        </Section>

        <Section id="experience" label="Experience">
          <RowList>
            {experience.map((e) => (
              <Row key={e.company} meta={e.period} title={e.role} subtitle={e.company}>
                <p>{e.summary}</p>
              </Row>
            ))}
          </RowList>
        </Section>

        <Section id="projects" label="Projects">
          <RowList>
            {byGroup("work").map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </RowList>
        </Section>

        <Section id="hackathons" label="Hackathons">
          <RowList>
            {byGroup("hackathon").map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </RowList>
        </Section>

        <Section id="open-source" label="Open source">
          <RowList>
            {byGroup("oss").map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </RowList>
          {contributions && (
            <div className="mt-16">
              <ContributionGraph calendar={contributions} user={profile.githubUser} />
            </div>
          )}
        </Section>

        <Section id="creative" label="Creative">
          <Creative />
        </Section>

        {posts.length > 0 && (
          <Section id="writing" label="Writing">
            <RowList>
              {posts.map((post) => (
                <Row
                  key={post.slug}
                  meta={<time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
                  title={post.title}
                  href={`/blog/${post.slug}`}
                >
                  <p>{post.summary}</p>
                </Row>
              ))}
            </RowList>
            <Link
              href="/blog"
              className="group mt-12 inline-flex items-center gap-1 text-sm font-medium text-foreground"
            >
              All writing
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Section>
        )}

        <Section id="contact" label="Contact">
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Open to backend and applied AI roles. Email is the fastest way to reach me:{" "}
            <a href={`mailto:${profile.email}`} className={inlineLink}>
              {profile.email}
            </a>
            . Or{" "}
            <a href={profile.calendarUrl} target="_blank" rel="noopener noreferrer" className={inlineLink}>
              book a call
            </a>
            .
          </p>
        </Section>

        <Footer />
      </div>
    </div>
  );
}
