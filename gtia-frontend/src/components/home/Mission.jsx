import { Link } from "react-router-dom";
import SectionHeading from "../shared/SectionHeading";
import ArrowIcon from "../shared/ArrowIcon";
import { buttonClass } from "../shared/buttonClass";
import { missionCards } from "../about/missionData";
import { asset } from "@/lib/asset";

// Web-sized copies of the club photo (1200px and 2400px wide).
const PHOTO = asset("/assets/images/home/mission/gtia-family");

/**
 * Mission: the statement, then a wide photo of the whole community with the
 * three mission pillars (shared with the About page) overlapping its bottom.
 */
const Mission = () => {
  return (
    <section className="w-full bg-white">
      <div className="page-container flex flex-col items-center gap-7 py-section md:gap-10">
        <SectionHeading
          align="center"
          size="h1"
          eyebrow="OUR MISSION"
          title={
            <>
              Bringing Georgia Tech to the world, and the world to
              Georgia&nbsp;Tech.
            </>
          }
          className="max-w-[780px] text-balance"
        />

        <div className="w-full">
          <figure data-reveal="scale" className="relative m-0">
            {/* Phones show the whole photo; wider screens trim the ceiling. */}
            <img
              src={`${PHOTO}.jpg`}
              srcSet={`${PHOTO}-1200.jpg 1200w, ${PHOTO}.jpg 2400w`}
              sizes="(min-width: 1440px) 1312px, 100vw"
              width="2400"
              height="1600"
              alt="GTIA members dressed up for a group photo at a formal dinner"
              className="aspect-[3/2] h-auto w-full rounded-panel object-cover object-bottom shadow-card md:aspect-[11/5]"
            />
            <figcaption className="absolute top-3 left-3 rounded-pill bg-white px-4 py-2 text-small font-semibold text-ink md:top-5 md:left-5">
              Our GTIA family
            </figcaption>
          </figure>

          {/* The overlap grows with the photo so it never covers anyone. */}
          <ul
            data-reveal
            className="relative mx-auto -mt-3 grid w-[calc(100%-1.5rem)] max-w-[960px] divide-y divide-line rounded-card bg-white px-5 py-1.5 shadow-float md:-mt-6 md:w-[calc(100%-4rem)] md:grid-cols-3 md:divide-x md:divide-y-0 md:px-2 md:py-6 xl:-mt-10"
          >
            {missionCards.map((card) => (
              <li
                key={card.id}
                className="flex items-center gap-4 py-3.5 md:flex-col md:gap-2 md:px-3 md:py-0 md:text-center lg:flex-row lg:justify-center lg:gap-4 lg:text-left"
              >
                <img
                  src={asset(card.icon)}
                  alt=""
                  className="size-11 shrink-0 object-contain lg:size-14"
                />
                <div className="min-w-0">
                  <h3 className="m-0 text-h3 font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="m-0 text-copy text-ink-soft">{card.short}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/about" data-reveal className={buttonClass()}>
          About us
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
};

export default Mission;
