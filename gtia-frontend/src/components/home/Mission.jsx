import { Link } from "react-router-dom";
import Eyebrow from "../shared/Eyebrow";

/**
 * Mission — from Paper "GTIA Homepage — Desktop" / Mission (13-0).
 * Left copy (620px bound) + right image panel (468×360, radius-lg).
 */
const Mission = () => {
  return (
    <section className="w-full bg-white">
      <div className="page-container flex flex-col items-stretch gap-12 py-section lg:flex-row lg:items-center lg:justify-between lg:gap-[72px]">
        {/* Up to 620px, the Paper bound, so the headline wraps */}
        <div className="box-border flex w-[min(620px,100%)] max-w-[620px] min-w-0 shrink-0 flex-col items-start gap-7 text-left lg:w-auto lg:shrink lg:basis-[620px]">
          <Eyebrow data-reveal>OUR MISSION</Eyebrow>

          <h2
            data-reveal
            className="m-0 w-full break-words text-h1 font-bold text-ink"
          >
            Bringing Georgia Tech to the world, and the world to Georgia&nbsp;Tech.
          </h2>

          <Link
            to="/about"
            data-reveal
            className="group inline-flex items-center gap-3 text-copy font-semibold tracking-nav text-ink no-underline transition-opacity hover:opacity-70"
          >
            ABOUT US
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 transition-transform group-hover:translate-x-1"
            >
              <circle
                cx="12"
                cy="12"
                r="11"
                stroke="var(--color-gold)"
                strokeWidth="1.5"
              />
              <path
                d="M9 12h6M12 9l3 3-3 3"
                stroke="var(--color-ink)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <img
            data-reveal="scale"
            src="/assets/images/events/night-market.jpg"
            alt="Night Market"
            className="h-[240px] w-full shrink-0 rounded-panel object-cover sm:h-[300px] lg:ml-auto lg:aspect-[620/380] lg:h-auto lg:w-auto lg:min-w-0 lg:max-w-[620px] lg:shrink lg:basis-[620px]"
          />
      </div>
    </section>
  );
};

export default Mission;
