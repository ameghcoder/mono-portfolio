import type { Metadata } from "next";
import { getAllPostMeta, getCategoryCounts } from "@/lib/blog";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { Footer } from "@/components/Footer";
import { SITE_URL, personSchema } from "@/lib/site";

const DESCRIPTION =
  "What I learned building and breaking production systems: RAG, backends, and Postgres.";

export const metadata: Metadata = {
  title: "Writing",
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  keywords: [
    "AI engineering blog",
    "RAG",
    "system design",
    "backend engineering",
    "PostgreSQL",
    PORTFOLIO_DATA.profile.name,
  ],
  openGraph: {
    title: `Writing — ${PORTFOLIO_DATA.profile.name}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPostMeta();
  const counts = getCategoryCounts();

  // schema.org Blog with each post as a BlogPosting — helps Google surface the
  // collection and gives LLMs a clean, structured index to cite.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Writing — ${PORTFOLIO_DATA.profile.name}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    author: personSchema,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.summary,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt ?? p.publishedAt,
      keywords: p.tags.join(", "),
      articleSection: p.category,
    })),
  };

  return (
    <div className="wide-container pt-14 md:pt-20 pb-16 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="max-w-[720px] space-y-3">
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-foreground">Writing</h1>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{DESCRIPTION}</p>
      </header>

      <div className="max-w-[720px]">
        <BlogIndex posts={posts} counts={counts} />
        <Footer />
      </div>
    </div>
  );
}
