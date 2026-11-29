import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "group inline-flex w-fit items-center justify-center gap-2.5 rounded-pill font-semibold no-underline transition-[scale,box-shadow] hover:scale-[1.03] hover:shadow-lift active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-ink text-white", // the default call to action
        secondary: "border border-ink text-ink", // second choices on light
        accent: "bg-gold text-ink", // on ink backgrounds
        outline: "border border-blue/45 text-white", // second choices on ink
      },
      size: {
        md: "px-8 py-3.5 text-copy leading-5 tracking-button",
        sm: "px-6 py-3 text-ui tracking-nav", // nav
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

/** Classes for a pill button. Works on <a>, <Link> or <button>. */
export const buttonClass = ({ variant, size, className } = {}) =>
  cn(button({ variant, size }), className);
