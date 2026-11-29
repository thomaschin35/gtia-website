// Homepage testimonials — Paper shape (placeholder until a CMS).
// Slide 1 is the Paper copy. Add real member quotes below; the carousel
// auto-rotates once there are two or more. `avatar` is optional (a gold
// circle shows without one).
//
// Template:
// {
//   id: 2,
//   quote: "…",
//   name: "First L.",
//   meta: "Class of 2027 · Country",
//   avatar: "/assets/images/testimonials/first-l.jpg",
// },

export const testimonials = [
  {
    id: 1,
    quote:
      "GTIA gave me a family the moment I landed in Atlanta. It's where I learned that being far from home could still feel like home.",
    name: "Melodie N.",
    meta: "Class of 2026 · France",
  },
];

// Event photos pinned beside the quotes. `place` positions each print inside
// the square-ish frame, `ratio` crops it, `tilt` is in degrees.
export const wordsPhotos = [
  {
    src: "/assets/images/home/in-their-words/night-market.jpg",
    alt: "GTIA members at Night Market on Tech Green",
    caption: "Night Market",
    place: "left-0 top-[4%] w-[58%]",
    ratio: "aspect-[4/3]",
    tilt: -4,
  },
  {
    src: "/assets/images/home/in-their-words/rooftop.jpg",
    alt: "Ambassadors together on a rooftop at night",
    caption: "Rooftop crew",
    place: "right-0 top-0 w-[44%]",
    ratio: "aspect-square",
    tilt: 5,
  },
  {
    src: "/assets/images/home/in-their-words/culture-fest.jpg",
    alt: "Students at Culture Fest",
    caption: "Culture Fest",
    place: "bottom-0 left-[22%] w-[54%]",
    ratio: "aspect-[3/2]",
    tilt: 2,
  },
];
