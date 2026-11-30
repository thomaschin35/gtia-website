import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

/**
 * One photo panel in the committee gallery. The active panel grows (taller
 * when stacked, wider when side by side) and fades in its description.
 * Hover (mouse only), tap, click and keyboard focus all open it.
 */
const CommitteePanel = ({ committee, active, onOpen }) => (
  <button
    type="button"
    aria-expanded={active}
    onClick={(event) => onOpen(event.currentTarget)}
    onFocus={(event) => onOpen(event.currentTarget)}
    onPointerEnter={(event) =>
      event.pointerType === "mouse" && onOpen(event.currentTarget)
    }
    className={cn(
      "relative w-full shrink-0 overflow-hidden rounded-panel text-left shadow-card",
      "transition-[height,flex-grow] duration-700 ease-smooth motion-reduce:transition-none",
      // set for a moment by keepOnScreen, to close a panel without animating
      "data-instant:transition-none data-instant:**:transition-none",
      active ? "h-100" : "h-22",
      // side by side on large screens
      "lg:h-full lg:min-w-0 lg:shrink lg:basis-0",
      active ? "lg:grow-[3.6]" : "lg:grow"
    )}
    style={{ backgroundColor: committee.tint }}
  >
    <img
      src={asset(committee.image)}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 size-full object-cover"
      style={{ objectPosition: committee.imageFocus }}
    />
    {/* darkens the lower part of the photo so the text stays readable */}
    <span
      aria-hidden="true"
      className="absolute inset-0 bg-linear-to-b from-ink/10 via-ink/80 via-60% to-ink/95 lg:from-ink/0 lg:from-35% lg:via-ink/85 lg:via-68%"
    />

    {/* name, while closed */}
    <span
      aria-hidden="true"
      className={cn(
        "absolute right-2 bottom-7 left-6 text-h3 font-bold text-white",
        "transition-opacity duration-300 motion-reduce:transition-none",
        "lg:bottom-6 lg:left-4 lg:text-item xl:left-5 xl:text-h3",
        active && "opacity-0"
      )}
    >
      {committee.title}
    </span>

    {/* name and description, while open. The fixed width on large screens
        stops the text re-wrapping while the panel is still widening. */}
    <span
      className={cn(
        "absolute right-6 bottom-6 left-6 flex flex-col gap-3 text-white",
        "lg:right-auto lg:bottom-8 lg:left-8 lg:w-[min(25rem,calc(47cqw-5.5rem))]",
        "transition-[opacity,translate] duration-500 ease-smooth motion-reduce:transition-none",
        active ? "translate-y-0 opacity-100 delay-150" : "translate-y-3 opacity-0"
      )}
    >
      <span className="h-0.5 w-7 bg-gold" aria-hidden="true" />
      <span className="text-h3 font-bold lg:text-title">{committee.title}</span>
      <span className="text-copy text-blue-100">{committee.description}</span>
    </span>
  </button>
);

export default CommitteePanel;
