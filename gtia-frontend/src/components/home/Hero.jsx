import { Link } from "react-router-dom";
import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import { buttonClass } from "../shared/buttonClass";
import Globe from "./Globe";
import { memberPhotos, memberStats } from "./heroData";
import { asset } from "@/lib/asset";

/**
 * Hero — from Paper "GTIA Homepage — Desktop" / Hero (D-0).
 * - Copy is a fixed 560px left column so the headline wraps to ~3 lines.
 * - Globe is absolute and pinned to the right on wide screens so it tracks
 *   resize; below `xl` it sits under the copy, fully in view, so it can be
 *   dragged without covering the text.
 */
const Hero = () => {
  return (
    <section
      id="hero"
      className="hero relative w-full overflow-hidden bg-wash"
    >
      <div className="page-container relative flex min-h-[760px] flex-col items-start justify-center pt-nav pb-8 xl:flex-row xl:items-center xl:justify-start xl:pb-28">
        {/* Fixed-width copy column — forces headline wrap like Paper (560px) */}
        <div className="relative z-10 box-border flex w-[min(560px,100%)] min-w-0 shrink-0 flex-col items-start gap-8 text-left">
          <Eyebrow data-reveal>GEORGIA TECH</Eyebrow>

          <h1
            data-reveal
            className="m-0 w-full break-words text-display font-bold text-ink"
          >
            International Ambassadors at Georgia Tech
          </h1>

          <p
            data-reveal
            className="m-0 w-full max-w-[440px] text-body text-ink-soft"
          >
            A student community connecting cultures, celebrating diversity, and
            building a global home on campus.
          </p>

          <Link to="/about" className={buttonClass()} data-reveal>
            LEARN MORE
            <ArrowIcon />
          </Link>

          <div data-reveal className="flex items-center gap-3.5">
            <div className="flex shrink-0" aria-hidden="true">
              {memberPhotos.map((src) => (
                <img
                  key={src}
                  src={asset(src)}
                  alt=""
                  className="-ml-3 size-11 rounded-pill border-[3px] border-blue-25 object-cover first:ml-0"
                />
              ))}
            </div>
            <p className="m-0 text-small text-ink-soft">
              <strong className="block text-copy font-semibold text-ink">
                {memberStats.ambassadors} ambassadors
              </strong>
              from {memberStats.countries} countries
            </p>
          </div>
        </div>

        {/* Interactive globe. Wide screens: pinned to the right, tucked a
            little under the nav and off the right edge. Smaller: under the copy. */}
        <div
          data-reveal="scale"
          role="group"
          aria-label="Interactive globe. Drag to spin it, or pick a greeting to meet an ambassador."
          className="pointer-events-none relative isolate mx-auto mt-10 size-[min(460px,92vw)] shrink-0 xl:absolute xl:-top-6 xl:-right-16 xl:mx-0 xl:mt-0 xl:size-[800px]"
        >
          <Globe />

        </div>
      </div>
    </section>
  );
};

export default Hero;
