import type { Project } from "@/data/portfolio";

export interface OutLink {
  label: string;
  href: string;
}

/** Every external link a project has, in one fixed order, so the homepage row
 * and the case study page always list them the same way. */
export function projectLinks(project: Project): OutLink[] {
  const l = project.fullContent.links;
  const links: (OutLink | false | undefined)[] = [
    l.live ? { label: "Live", href: l.live } : undefined,
    l.github ? { label: "Code", href: l.github } : undefined,
    l.npm ? { label: "npm", href: l.npm } : undefined,
    project.video ? { label: "Video", href: `https://youtu.be/${project.video.youtubeId}` } : undefined,
    l.systemDesign ? { label: "System design", href: l.systemDesign } : undefined,
    l.post ? { label: "LinkedIn post", href: l.post } : undefined,
  ];
  return links.filter((x): x is OutLink => !!x);
}

/** Homepage section each project group is listed under. */
export const GROUP_SECTION: Record<Project["group"], { id: string; label: string }> = {
  work: { id: "projects", label: "Projects" },
  hackathon: { id: "hackathons", label: "Hackathons" },
  oss: { id: "open-source", label: "Open source" },
};
