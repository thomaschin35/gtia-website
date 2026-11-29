import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge has to know our custom token names, otherwise it reads
// e.g. `text-copy` as a colour and drops it when combined with `text-ink`.
// Keep these lists in step with src/styles/tailwind.css.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display", "h1", "h2", "title", "h3", "item",
        "body", "copy", "ui", "small", "label", "caption",
      ],
      tracking: ["button", "nav", "label", "eyebrow"],
      radius: ["chip", "card", "panel", "pill"],
      shadow: ["soft", "card", "lift", "float"],
      spacing: ["section", "nav"],
      container: ["page"],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
