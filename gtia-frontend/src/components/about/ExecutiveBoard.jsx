import SectionHeading from "../shared/SectionHeading";
import { asset } from "@/lib/asset";

// Path is relative to public/.
const IMAGE_SRC = asset("/assets/images/about/exec-board.PNG");

/**
 * Executive Board — from Paper "GTIA About — Desktop" / Executive Board (82-0).
 * Image left (620×380) + copy right (560px bound). Not the old passport cards.
 */
const ExecutiveBoard = () => {
  return (
    <section id="eboard" className="executive-board w-full scroll-mt-28 bg-white">
      <div className="page-container flex flex-col items-stretch gap-12 py-section lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        {IMAGE_SRC ? (
          <img
            data-reveal="scale"
            src={IMAGE_SRC}
            alt="GTIA executive board"
            className="h-[240px] w-full shrink-0 rounded-panel object-cover sm:h-[300px] lg:aspect-[620/380] lg:h-auto lg:w-auto lg:min-w-0 lg:max-w-[620px] lg:shrink lg:basis-[620px]"
          />
        ) : (
          <div
            className="h-[240px] w-full shrink-0 rounded-panel bg-blue-50 sm:h-[300px] lg:h-[380px] lg:w-[620px] lg:max-w-[620px]"
            role="img"
            aria-label="Executive board photo placeholder"
          />
        )}

        <div className="w-[min(560px,100%)] min-w-0 shrink-0 lg:w-auto lg:shrink lg:basis-[560px]">
          <SectionHeading
            size="h1"
            eyebrow="LEADERSHIP"
            title="Our Executive Board"
            body="The executive board sets the direction of GTIA — from welcome week to cultural nights — and works alongside every committee so ambassadors and incoming students have a place to land."
            bodyClassName="max-w-[520px]"
          />
        </div>
      </div>
    </section>
  );
};

export default ExecutiveBoard;
