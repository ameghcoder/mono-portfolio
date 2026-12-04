"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clapperboard, Code2 } from "lucide-react";
import { SectionNav } from "@/components/SectionNav";
import { cn } from "@/lib/utils";

/**
 * The homepage has two views: Coding (the default, what a hiring reader came
 * for) and Creative (films and videos). Both are server-rendered; the
 * inactive one is hidden. The choice lives in `?view=creative` so a link can
 * open straight into it.
 */
export type View = "coding" | "creative";

const VIEWS: { id: View; label: string; icon: typeof Code2 }[] = [
  { id: "coding", label: "Coding", icon: Code2 },
  { id: "creative", label: "Creative", icon: Clapperboard },
];

const ViewContext = createContext<{ view: View; setView: (v: View) => void } | null>(null);

function useView() {
  const ctx = useContext(ViewContext);
  if (!ctx) throw new Error("useView must be used inside <ViewProvider>");
  return ctx;
}

export function ViewProvider({ children }: { children: React.ReactNode }) {
  const [view, setViewState] = useState<View>("coding");

  // Read the URL after hydration; the server always renders Coding first.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("view");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the URL once on mount
    if (fromUrl === "creative") setViewState("creative");
  }, []);

  function setView(next: View) {
    setViewState(next);
    const url = new URL(window.location.href);
    if (next === "coding") url.searchParams.delete("view");
    else url.searchParams.set("view", next);
    url.hash = "";
    window.history.replaceState(null, "", url);
    window.scrollTo({ top: 0 });
  }

  return <ViewContext.Provider value={{ view, setView }}>{children}</ViewContext.Provider>;
}

export function ViewTabs({ className }: { className?: string }) {
  const { view, setView } = useView();

  return (
    <div
      role="tablist"
      aria-label="What to show"
      className={cn("inline-flex items-center gap-0.5 rounded-xl border border-border bg-background/80 p-1 backdrop-blur-md", className)}
    >
      {VIEWS.map(({ id, label, icon: Icon }) => {
        const active = view === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={`view-${id}`}
            onClick={() => setView(id)}
            className={cn(
              "relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors duration-200",
              active ? "text-background" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId="view-tab-pill"
                aria-hidden="true"
                className="absolute inset-0 rounded-lg bg-foreground"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <Icon size={13} aria-hidden="true" className="relative" />
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ViewPane({ id, children }: { id: View; children: React.ReactNode }) {
  const { view } = useView();
  return (
    <div id={`view-${id}`} role="tabpanel" hidden={view !== id}>
      {children}
    </div>
  );
}

/** Section nav for whichever view is showing. */
export function ViewSectionNav({
  sections,
}: {
  sections: Record<View, { id: string; label: string }[]>;
}) {
  const { view } = useView();
  return <SectionNav key={view} sections={sections[view]} />;
}
