import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CreativeVideo } from "@/data/portfolio";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const watchUrl = (id: string) => `https://youtu.be/${id}`;

/** Posters stay greyscale to match the monochrome page, and colour in on hover. */
function Film({ video }: { video: CreativeVideo }) {
  return (
    <li>
      <a
        href={watchUrl(video.youtubeId)}
        target="_blank"
        rel="noopener noreferrer"
        className="group block space-y-3"
      >
        <span className="relative block aspect-video overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={video.poster.src}
            alt={video.poster.alt}
            fill
            sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 100vw"
            className="object-cover transition-[filter,transform] duration-500 ease-out md:grayscale group-hover:grayscale-0 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] text-white/90">
            {video.duration}
          </span>
        </span>
        <span className="block space-y-1">
          <span className="flex items-center gap-1 text-sm font-medium text-foreground">
            {video.title}
            <ArrowUpRight
              size={13}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
            {video.kind}
            {video.views && <span className="text-foreground"> · {video.views}</span>}
          </span>
        </span>
      </a>
    </li>
  );
}

export function Films() {
  const { films } = PORTFOLIO_DATA.creative;

  return (
    <div className="space-y-6">
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        AI short films I made with my brother{" "}
        <a
          href={films.collaborator.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:decoration-foreground"
        >
          {films.collaborator.name}
        </a>{" "}
        for the {films.event}.
      </p>
      <ul className="grid gap-6 sm:grid-cols-3 sm:gap-4">
        {films.videos.map((v) => (
          <Film key={v.youtubeId} video={v} />
        ))}
      </ul>
    </div>
  );
}

export function Videos() {
  const { other } = PORTFOLIO_DATA.creative;

  return (
    <div className="space-y-6">
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        Videos I edit for fun, in different styles.
      </p>
      <ul className="space-y-4">
        {other.map((v) => (
          <li key={v.youtubeId}>
            <a
              href={watchUrl(v.youtubeId)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <span className="relative block aspect-video w-32 shrink-0 overflow-hidden rounded-lg border border-border bg-card">
                <Image
                  src={v.poster.src}
                  alt={v.poster.alt}
                  fill
                  sizes="128px"
                  className="object-cover transition-[filter] duration-500 md:grayscale group-hover:grayscale-0"
                />
              </span>
              <span className="space-y-1">
                <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                  {v.title}
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                  {v.kind} · {v.duration}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
