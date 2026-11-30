import { Link } from "react-router-dom";
import Eyebrow from "../shared/Eyebrow";
import { buttonClass } from "../shared/buttonClass";
import { asset } from "@/lib/asset";

const jumpLinks = [
  { label: "Annual", id: "annual-events", variant: "accent" },
  { label: "Workshops", id: "workshop-events", variant: "outline" },
  { label: "Internal", id: "internal-events", variant: "outline" },
];

/**
 * Events header: a navy banner with the page title, a jump button for each
 * event list and the painted GTIA logo (above the text on phones).
 */
const EventIntro = () => {
  return (
    <section className="event-intro w-full">
      <div className="page-container pt-28 max-md:px-4 md:pt-30">
        <div className="flex flex-col-reverse gap-6 rounded-panel bg-ink bg-spotlight px-6 pt-8 pb-7 shadow-lift md:flex-row md:items-center md:justify-between md:px-8 md:py-10 lg:gap-12 lg:px-16">
          <div className="flex min-w-0 flex-col items-start gap-4 md:gap-5">
            <Eyebrow onDark data-reveal>
              GTIA events
            </Eyebrow>
            <h1 data-reveal className="m-0 text-display font-bold text-white">
              Come celebrate
              <br />
              with us
            </h1>
            <p data-reveal className="m-0 max-w-[460px] text-body text-blue-100">
              Night markets, workshops and ambassador socials, all year round.
              Wherever home is, you are welcome here.
            </p>
            <nav
              data-reveal
              aria-label="Event types"
              className="flex flex-wrap gap-2 pt-2 md:gap-2.5"
            >
              {jumpLinks.map((link) => (
                <Link
                  key={link.id}
                  to={`#${link.id}`}
                  className={buttonClass({
                    variant: link.variant,
                    size: "sm",
                    className:
                      "min-h-11 px-5.5 tracking-button max-md:px-3.5 max-md:text-small max-md:tracking-[0.02em]",
                  })}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* The gif has wide clear margins, so this box crops to the paint. */}
          <div
            data-reveal="scale"
            aria-hidden="true"
            className="relative aspect-[1289/1663] h-42 shrink-0 self-center overflow-hidden md:h-[clamp(15rem,24vw,19.375rem)] lg:mr-[clamp(0rem,4vw,4rem)]"
          >
            <picture>
              {/* A gif can't be paused, so reduced motion gets a still. */}
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet={asset("/assets/images/home/logo-still.png")}
              />
              <img
                src={asset("/assets/images/home/logo.gif")}
                alt=""
                className="absolute -top-[10.16%] -left-[27.4%] w-[158.9%] max-w-none"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventIntro;
