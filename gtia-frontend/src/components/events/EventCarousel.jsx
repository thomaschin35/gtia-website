import { useEffect, useMemo, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import EventCard from "../home/EventCard";
import { cn } from "@/lib/utils";
import SectionHeading from "../shared/SectionHeading";

const MESSAGES = {
  loading: "Loading events…",
  error: "We couldn't load the events. Please refresh the page to try again.",
  ready: "Nothing here just yet. Check back soon.",
};

/**
 * One list of events: a carousel, or a message while there is nothing to show.
 * The slider only mounts with slides, because keen-slider has no track to
 * measure without them.
 */
const EventCarousel = ({ events, status = "ready", ...section }) =>
  events.length > 0 ? (
    // A new key restarts the slider when its slides change.
    <EventSlider key={events.map((event) => event.id).join()} events={events} {...section} />
  ) : (
    <EventSection {...section}>
      <p
        role="status"
        className="m-0 flex min-h-[210px] w-full items-center justify-center rounded-card border border-line bg-white p-6 text-center text-copy text-ink-soft"
      >
        {MESSAGES[status]}
      </p>
    </EventSection>
  );

/** The section chrome that both states share. */
function EventSection({ id, eyebrow, title, className = "bg-white", contentClassName, arrows, children }) {
  return (
    <section id={id} className={cn("w-full scroll-mt-28", className)}>
      <div
        className={cn(
          "page-container flex flex-col items-center gap-12 py-section",
          contentClassName
        )}
      >
        <div className="flex w-full items-center justify-between gap-3">
          <SectionHeading
            size="h1"
            eyebrow={eyebrow}
            title={title}
            className="flex-1"
          />
          {arrows}
        </div>
        {children}
      </div>
    </section>
  );
}

/**
 * Event carousel — Paper Events section chrome + existing keen-slider.
 * Header-row arrows (not overlay); 1 / 2 / 3 cards per view.
 */
function EventSlider({ events, ...section }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [maxIdx, setMaxIdx] = useState(() => Math.max(events.length - 1, 0));

  // Options must be referentially stable — a new object each render
  // makes keen-slider re-init and snaps back to slide 0.
  const sliderOptions = useMemo(
    () => ({
      initial: 0,
      rubberband: false,
      slides: { perView: 1, spacing: 28 },
      breakpoints: {
        "(min-width: 768px)": {
          slides: { perView: 2, spacing: 28 },
        },
        "(min-width: 1024px)": {
          slides: { perView: 3, spacing: 28 },
        },
      },
      slideChanged(slider) {
        setCurrentSlide(slider.track.details.rel);
      },
    }),
    []
  );

  const [sliderRef, instanceRef] = useKeenSlider(sliderOptions);

  // keen-slider's first layout can miss slide widths; refresh once mounted.
  useEffect(() => {
    const slider = instanceRef.current;
    if (!slider) return;
    slider.update();
    setMaxIdx(slider.track.details.maxIdx);
  }, []);

  const showArrows = maxIdx > 0;

  return (
    <EventSection
      {...section}
      arrows={
        showArrows && (
          <div className="flex shrink-0 items-center gap-2.5">
            <Arrow
              direction="prev"
              disabled={currentSlide === 0}
              onClick={(event) => {
                event.stopPropagation();
                instanceRef.current?.prev();
              }}
            />
            <Arrow
              direction="next"
              disabled={currentSlide === maxIdx}
              onClick={(event) => {
                event.stopPropagation();
                instanceRef.current?.next();
              }}
            />
          </div>
        )
      }
    >
      {/* Reveal the carousel as a whole, never its slides. */}
      <div data-reveal className="w-full overflow-hidden">
        <div ref={sliderRef} className="keen-slider">
          {events.map((event) => (
            <div className="keen-slider__slide min-w-0" key={event.id}>
              <EventCard {...event} className="h-full w-full max-w-none" />
            </div>
          ))}
        </div>
      </div>
    </EventSection>
  );
}

function Arrow({ direction, disabled, onClick }) {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrev ? "Previous events" : "Next events"}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-pill border border-line transition-[opacity,scale] enabled:hover:scale-110 enabled:active:scale-95",
        isPrev ? "bg-white" : "bg-ink",
        disabled && "cursor-not-allowed opacity-40"
      )}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d={isPrev ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
          stroke={isPrev ? "var(--color-ink)" : "var(--color-white)"}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default EventCarousel;
