import { Link } from "react-router-dom";
import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import { buttonClass } from "../shared/buttonClass";

// Placeholder globe (served from public/). Swap this file to update the hero art.
const GLOBE_SRC = "/assets/images/home/globe1.png";

/**
 * Hero — from Paper "GTIA Homepage — Desktop" / Hero (D-0).
 * - Copy is a fixed 560px left column so the headline wraps to ~3 lines.
 * - Globe is absolute and pinned to the right (right: 16px) so it tracks resize.
 */
const Hero = () => {
  return (
    <section
      id="hero"
      className="hero relative w-full overflow-hidden bg-wash"
    >
      <div className="page-container relative flex min-h-[760px] items-center pt-nav pb-28">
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
        </div>

        {/* Pinned to the right; oversized so it bleeds off the top/right edge */}
        <div
          data-reveal="scale"
          role="img"
          aria-label="Illustrated globe representing GTIA's international community"
          className="pointer-events-none absolute -top-24 -right-20 size-[min(920px,78vw)] lg:size-[850px]"
        >
          <div
            className="absolute inset-0 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${GLOBE_SRC})` }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
