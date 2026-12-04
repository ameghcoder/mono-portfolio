import { cn } from "@/lib/utils";

/**
 * A page section in the split layout. On phones and tablets the heading sticks
 * to the top while you scroll through it. On desktop the left column's nav
 * already says where you are, so by default the heading is kept for screen
 * readers only; long-form pages pass `desktopHeading` to keep it visible.
 */
export function Section({
  id,
  label,
  desktopHeading = false,
  className,
  children,
}: {
  id: string;
  label: string;
  desktopHeading?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("mb-24 scroll-mt-16 lg:mb-32 lg:scroll-mt-20", className)}
    >
      <div
        className={cn(
          "sticky top-0 z-20 -mx-6 mb-6 bg-background/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12",
          desktopHeading
            ? "lg:static lg:mx-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:pb-0 lg:backdrop-blur-none"
            : "lg:sr-only"
        )}
      >
        <h2
          id={`${id}-heading`}
          className={cn(
            "font-mono text-[11px] uppercase tracking-[0.16em] text-foreground",
            desktopHeading && "lg:text-muted-foreground"
          )}
        >
          {label}
        </h2>
      </div>
      {children}
    </section>
  );
}
