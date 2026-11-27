import { cn } from "@/lib/utils";

const variants = {
  // Above a left-aligned heading: gold rule, then ink-soft text.
  section: "tracking-eyebrow text-ink-soft",
  // Above a centred heading: gold text, no rule.
  centered: "tracking-eyebrow text-gold-text",
  // Inside a card. Add `onDark` on ink backgrounds.
  card: "tracking-label text-gold-text",
};

/** The small uppercase label that introduces a section or card. */
const Eyebrow = ({ variant = "section", onDark = false, className, children, ...props }) => (
  <span
    className={cn(
      "flex items-center gap-2.5 text-small font-semibold uppercase",
      variants[variant],
      onDark && "text-gold",
      className
    )}
    {...props}
  >
    {variant === "section" && (
      // data-rule: draws itself in when the eyebrow is revealed (tailwind.css)
      <span className="h-0.5 w-7 shrink-0 bg-gold" data-rule aria-hidden="true" />
    )}
    {children}
  </span>
);

export default Eyebrow;
