import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { getAllPostMeta, formatDate } from "@/lib/blog";
import { getContributions } from "@/lib/github";
import { projectLinks } from "@/lib/project-links";
import { Sidebar } from "@/components/home/Sidebar";
import { Section } from "@/components/Section";
import { Row, RowList } from "@/components/Row";
import { Films, Videos } from "@/components/home/Creative";
import { ViewPane, ViewProvider, ViewTabs } from "@/components/home/Views";
import { ContributionGraph } from "@/components/ContributionGraph";
import { Footer } from "@/components/Footer";

const CONTACT = { id: "contact", label: "Contact" };

const SECTIONS = {
  coding: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "hackathons", label: "Hackathons" },
    { id: "open-source", label: "Open source" },
    { id: "writing", label: "Writing" },
    CONTACT,
  ],
  creative: [
    { id: "films", label: "Films" },
    { id: "videos", label: "Videos" },
    CONTACT,
  ],
};

// Every section after the first in a column gets a divider line above it.
const divided =
  "mb-0 lg:mb-0 border-t border-border py-12 first:border-t-0 first:pt-0 lg:py-14";

function projectMeta(p: Project) {
  if (p.hackathon) return `${p.hackathon.date} · ${p.hackathon.format}`;
  if (p.status)
    return p.statusNote ? `${p.status} · ${p.statusNote}` : p.status;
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
  const byGroup = (g: Project["group"]) =>
    projects.filter((p) => p.group === g);
  const posts = getAllPostMeta().slice(0, 4);
  const contributions = await getContributions(profile.githubUser);

  return (
    <ViewProvider>
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-8 lg:px-16">
        <Sidebar sections={SECTIONS} />

        <div className="lg:w-[54%] lg:pb-16">
          {/* Desktop: the view switch floats at the top right while you scroll. */}
          <div className="pointer-events-none sticky top-0 z-30 hidden justify-end pt-6 pb-4 lg:flex">
            <ViewTabs className="pointer-events-auto" />
          </div>

          <ViewPane id="coding">
            <Section
              className={divided}
              desktopHeading
              id="about"
              label="About"
            >
              <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                {about.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.1em] leading-relaxed text-muted-foreground/80">
                {stack.join(" · ")}
              </p>
            </Section>

            <Section
              className={divided}
              desktopHeading
              id="experience"
              label="Experience"
            >
              <RowList>
                {experience.map((e) => (
                  <Row
                    key={e.company}
                    meta={e.period}
                    title={e.role}
                    subtitle={e.company}
                  >
                    <p>{e.summary}</p>
                  </Row>
                ))}
              </RowList>
            </Section>

            <Section
              className={divided}
              desktopHeading
              id="projects"
              label="Projects"
            >
              <RowList>
                {byGroup("work").map((p) => (
                  <ProjectRow key={p.slug} project={p} />
                ))}
              </RowList>
            </Section>

            <Section
              className={divided}
              desktopHeading
              id="hackathons"
              label="Hackathons"
            >
              <RowList>
                {byGroup("hackathon").map((p) => (
                  <ProjectRow key={p.slug} project={p} />
                ))}
              </RowList>
            </Section>

            <Section
              className={divided}
              desktopHeading
              id="open-source"
              label="Open source"
            >
              <RowList>
                {byGroup("oss").map((p) => (
                  <ProjectRow key={p.slug} project={p} />
                ))}
              </RowList>
              {contributions && (
                <div className="mt-16">
                  <ContributionGraph
                    calendar={contributions}
                    user={profile.githubUser}
                  />
                </div>
              )}
            </Section>

            {posts.length > 0 && (
              <Section
                className={divided}
                desktopHeading
                id="writing"
                label="Writing"
              >
                <RowList>
                  {posts.map((post) => (
                    <Row
                      key={post.slug}
                      meta={
                        <time dateTime={post.publishedAt}>
                          {formatDate(post.publishedAt)}
                        </time>
                      }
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
          </ViewPane>

          <ViewPane id="creative">
            <Section
              className={divided}
              desktopHeading
              id="films"
              label="Films"
            >
              <Films />
            </Section>
            <Section
              className={divided}
              desktopHeading
              id="videos"
              label="Videos"
            >
              <Videos />
            </Section>
          </ViewPane>

          <Section
            className={divided}
            desktopHeading
            id="contact"
            label="Contact"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Open to backend and applied AI roles. Email me at{" "}
              <a href={`mailto:${profile.email}`} className={inlineLink}>
                {profile.email}
              </a>{" "}
              or{" "}
              <a
                href={profile.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                book a call
              </a>
              .
            </p>
          </Section>

          <Footer />
        </div>
      </div>
    </ViewProvider>
  );
}
