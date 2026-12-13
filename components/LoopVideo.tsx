"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string;
  className?: string;
  /** Playback speed; below 1 reads as slow motion. */
  rate?: number;
  /** Start immediately (above the fold) instead of waiting to scroll into view. */
  eager?: boolean;
};

/**
 * A silent, decorative background loop. It downloads and plays only while it
 * is on screen and pauses when it leaves. People who ask their device for
 * reduced motion get the poster frame and no playback at all.
 */
export function LoopVideo({ src, poster, className = "", rate = 1, eager = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.defaultPlaybackRate = rate;
    v.playbackRate = rate;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          v.playbackRate = rate;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [rate]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
