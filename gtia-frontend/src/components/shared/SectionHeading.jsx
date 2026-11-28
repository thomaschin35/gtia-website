import { cn } from "@/lib/utils";
import Eyebrow from "./Eyebrow";

/**
 * Eyebrow, heading and optional intro paragraph.
 * `subtitle` adds one line directly under the heading.
 *
 * size   "h1" for page titles and marquee headings, "h2" for sections.
 * align  "center" centres the block and drops the gold rule.
 * split  puts the intro in a second column on large screens.
 */
const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  body,
  as: Heading = "h2",
  size = "h2",
  align = "left",
  split = false,
  className,
  bodyClassName,
}) => {
  const centered = align === "center";
  const stack = cn(
    "flex min-w-0 flex-col gap-4",
    centered ? "items-center text-center" : "items-start text-left"
  );

  return (
    <div
      className={cn(
        stack,
        "w-full",
        split && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className
      )}
    >
      <div className={cn(stack, split && "max-w-[640px]")}>
        {eyebrow && (
          <Eyebrow variant={centered ? "centered" : "section"} data-reveal>
            {eyebrow}
          </Eyebrow>
        )}
        <Heading
          data-reveal
          className={cn(
            "m-0 break-words font-bold text-ink",
            size === "h1" ? "text-h1" : "text-h2"
          )}
        >
          {title}
        </Heading>
        {subtitle && (
          <p data-reveal className="m-0 text-body font-medium text-ink">
            {subtitle}
          </p>
        )}
      </div>
      {body && (
        <p
          data-reveal
          className={cn(
            "m-0 text-body text-ink-soft",
            split ? "max-w-[480px]" : "max-w-[640px]",
            bodyClassName
          )}
        >
          {body}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
