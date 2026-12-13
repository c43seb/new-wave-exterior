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
    src: "/images/site/screen-rinsed.jpg",
    alt: "A freshly rinsed window screen beaded with water, leaning against a limestone wall",
    position: "50% 35%",
  },
  "pressure-washing": {
    src: "/images/site/driveway-half-washed.jpg",
    alt: "A concrete driveway halfway through pressure washing: grimy on one side, clean and wet on the other",
    position: "50% 50%",
  },
};
