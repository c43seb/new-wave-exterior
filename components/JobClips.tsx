"use client";

import { useEffect, useRef, useState } from "react";

type Clip = { src: string; poster: string; title: string; note: string };

const clips: Clip[] = [
  {
    src: "/videos/water-fed-pole.mp4",
    poster: "/videos/water-fed-pole.jpg",
    title: "Outside, on the pole",
    note: "A water-fed pole scrubs and rinses high glass from the ground.",
  },
  {
    src: "/videos/interior-detail.mp4",
    poster: "/videos/interior-detail.jpg",
    title: "Inside, by hand",
    note: "Interior glass detailed edge to edge, by hand.",
  },
];

function ClipCard({ clip, index }: { clip: Clip; index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className={index === 1 ? "sm:mt-24" : ""}>
      <div className="group relative aspect-[9/16] overflow-hidden rounded-card bg-bg-sunken">
        <video
          ref={ref}
          className="h-full w-full object-cover"
          src={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={clip.title}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? `Play: ${clip.title}` : `Pause: ${clip.title}`}
          className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-bg/85 text-ink backdrop-blur transition hover:bg-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {paused ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" />
            </svg>
          )}
        </button>
        <span className="label absolute left-4 top-4 rounded-full bg-bg/85 px-3 py-1.5 text-ink backdrop-blur">
          Real job
        </span>
      </div>
      <figcaption className="mt-5">
        <p className="font-display text-[1.7rem] leading-tight tracking-[-0.01em]">{clip.title}</p>
        <p className="mt-2 max-w-[36ch] text-[15px] leading-relaxed text-ink-soft">{clip.note}</p>
      </figcaption>
    </figure>
  );
}

export function JobClips() {
  return (
    <div data-stagger className="mt-16 grid gap-12 sm:grid-cols-2 sm:gap-8 lg:mx-auto lg:max-w-[880px] lg:gap-12">
      {clips.map((c, i) => (
        <ClipCard key={c.src} clip={c} index={i} />
      ))}
    </div>
  );
}
