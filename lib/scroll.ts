/** Smooth-scroll to an element id, through Lenis when it's running. */
export function scrollToId(id: string, offset = -90) {
  const el = document.getElementById(id);
  if (!el) return false;
  const target = () => el.getBoundingClientRect().top + window.scrollY + offset;
  if (window.__lenis) {
    // Numeric target, then a correction pass in case layout shifted mid-scroll
    // (lazy images, reveal animations).
    window.__lenis.scrollTo(target(), {
      duration: 1.2,
      onComplete: () => {
        if (Math.abs(el.getBoundingClientRect().top + offset) > 8) {
          window.__lenis?.scrollTo(target(), { duration: 0.4 });
        }
      },
    });
  } else {
    window.scrollTo({ top: target(), behavior: "smooth" });
  }
  return true;
}
