import SectionHeading from "../shared/SectionHeading";
import { asset } from "@/lib/asset";

// Path is relative to public/.
const IMAGE_SRC = asset("/assets/images/about/about-us.JPG");

/**
 * Who We Are — from Paper "GTIA About — Desktop" / Who We Are (64-0).
 * Left copy (560px bound) + right image slot (620×380, radius-lg).
 */
const WhoWeAre = () => {
  return (
    <section id="who-we-are" className="who-we-are w-full bg-white">
      <div className="page-container flex flex-col items-stretch gap-12 pt-nav pb-section lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="w-[min(560px,100%)] min-w-0 shrink-0 lg:w-auto lg:shrink lg:basis-[560px]">
          <SectionHeading
            as="h1"
            size="h1"
            eyebrow="ABOUT US"
            title="Who are we?"
            body="Georgia Tech International Ambassadors is a student organization that welcomes incoming international students, celebrates cultures from around the world, and builds a home on campus for anyone who wants to belong globally."
            bodyClassName="max-w-[520px]"
          />
        </div>

        {IMAGE_SRC ? (
          <img
            data-reveal="scale"
            src={IMAGE_SRC}
            alt="Georgia Tech International Ambassadors community"
            className="h-[360px] w-full shrink-0 rounded-panel object-cover sm:h-[400px] lg:ml-auto lg:aspect-[620/500] lg:h-auto lg:w-auto lg:min-w-0 lg:max-w-[620px] lg:shrink lg:basis-[620px]"
          />
        ) : (
          <div
            className="h-[240px] w-full shrink-0 rounded-panel bg-blue-50 sm:h-[300px] lg:ml-auto lg:h-[380px] lg:w-[620px] lg:max-w-[620px]"
            role="img"
            aria-label="Who we are photo placeholder"
          />
        )}
      </div>
    </section>
  );
};

export default WhoWeAre;
