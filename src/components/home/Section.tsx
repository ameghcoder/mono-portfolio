/**
 * A homepage section. On phones and tablets the heading sticks to the top while
 * you scroll through it; on desktop the left column's nav already says where
 * you are, so the heading is kept for screen readers only.
 */
export function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mb-24 scroll-mt-16 lg:mb-32 lg:scroll-mt-20">
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-background/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only">
        <h2 id={`${id}-heading`} className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
          {label}
        </h2>
      </div>
      {children}
    </section>
  );
}
