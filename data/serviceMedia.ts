/** One image per service, shared by the homepage showcase and /services. */
/** `position` is the CSS object-position used when the image is cropped. */
export const serviceMedia: Record<string, { src: string; alt: string; position?: string }> = {
  "window-cleaning-exterior": {
    src: "/images/about/water-fed-pole-cleaning.jpg",
    alt: "New Wave Exterior cleaning second-story windows with a water-fed pole",
  },
  "window-cleaning-interior": {
    src: "/images/site/interior-cleaning.jpg",
    alt: "New Wave Exterior detailing interior windows by hand from a step ladder, with drop cloths protecting the floor",
    position: "50% 40%",
  },
  "screen-cleaning": {
    src: "/images/site/screen-cleaning-driveway.jpg",
    alt: "New Wave Exterior scrubbing a removed window screen on a drop cloth, with more screens waiting by the garage",
    position: "50% 45%",
  },
  "pressure-washing": {
    src: "/images/site/surface-cleaner-driveway.jpg",
    alt: "New Wave Exterior running a surface cleaner down a driveway, leaving a clean strip behind",
    position: "45% 55%",
  },
};
