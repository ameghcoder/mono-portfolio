"use client";

import { useState } from "react";
import { CATEGORIES, formatDate, type Category, type PostMeta } from "@/lib/blog-types";
import { Row, RowList } from "@/components/Row";
import { cn } from "@/lib/utils";

type Filter = "All" | Category;

export function BlogIndex({
  posts,
  counts,
}: {
  posts: PostMeta[];
  counts: Record<Category, number>;
}) {
  const [filter, setFilter] = useState<Filter>("All");

  // Only show category tabs that actually have posts.
  const tabs: { label: Filter; count: number }[] = [
    { label: "All", count: posts.length },
    ...CATEGORIES.filter((c) => counts[c] > 0).map((c) => ({ label: c as Filter, count: counts[c] })),
  ];

  const visible = filter === "All" ? posts : posts.filter((p) => p.category === filter);

  return (
    <div className="space-y-12">
      {tabs.length > 2 && (
        <div className="flex flex-wrap items-center gap-5" role="tablist" aria-label="Filter posts by category">
          {tabs.map(({ label, count }) => {
            const isActive = filter === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(label)}
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {label}
                <span className="ml-1.5 opacity-50">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing here yet.</p>
      ) : (
        <RowList>
          {visible.map((post) => (
            <Row
              key={post.slug}
              meta={
                <>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span className="block mt-1 normal-case tracking-normal">{post.readingTimeMinutes} min read</span>
                </>
              }
              title={post.title}
              href={`/blog/${post.slug}`}
              tags={[post.category, ...post.tags.slice(0, 3)]}
            >
              <p>{post.summary}</p>
            </Row>
          ))}
        </RowList>
      )}
    </div>
  );
}
