import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import SectionHeading from "../shared/SectionHeading";
import ResourceLink from "./ResourceLink";
import { careerHub } from "./resourcesData";

/**
 * Career hub — Paper "GTIA Resources — Desktop" / Career (KP-0).
 */
const Career = () => {
  return (
    <section id="career" className="career w-full scroll-mt-28 bg-blue-25">
      <div className="page-container flex flex-col gap-12 py-section">
        <SectionHeading
          split
          eyebrow={careerHub.eyebrow}
          title={careerHub.title}
          body={careerHub.body}
        />

        <div className="flex w-full flex-col gap-6 lg:flex-row">
          {careerHub.cards.map((card) => (
            <article
              key={card.id}
              data-reveal
              className="flex min-h-[280px] w-full flex-col justify-between gap-7 rounded-panel bg-white px-9 pt-9 pb-8"
            >
              <div className="flex max-w-[480px] flex-col gap-4">
                <Eyebrow variant="card">{card.overline}</Eyebrow>
                <h3 className="m-0 text-title font-bold text-ink">{card.title}</h3>
                <p className="m-0 text-copy text-ink-soft">{card.body}</p>
              </div>
              <ResourceLink
                href={card.href}
                className="group inline-flex w-fit items-center gap-2.5 no-underline"
              >
                <span className={`text-ui font-semibold ${card.ctaClass}`}>
                  {card.cta}
                </span>
                <ArrowIcon size={16} />
              </ResourceLink>
            </article>
          ))}
        </div>

        <div className="flex w-full flex-col gap-6 border-t border-line pt-2 lg:flex-row lg:gap-12">
          {careerHub.doors.map((door) => (
            <ResourceLink
              key={door.title}
              href={door.href}
              data-reveal
              className="group flex w-full items-center justify-between gap-4 no-underline transition-opacity hover:opacity-70"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <Eyebrow variant="card">{door.overline}</Eyebrow>
                <span className="text-item font-semibold text-ink">{door.title}</span>
              </span>
              <ArrowIcon />
            </ResourceLink>
          ))}
        </div>

        <ResourceLink
          href={careerHub.more.href}
          data-reveal
          className="group hover-lift flex w-full flex-col items-start justify-between gap-6 rounded-card bg-ink px-7 py-5 no-underline sm:flex-row sm:items-center"
        >
          <span className="max-w-[640px] text-copy text-blue-100">
            {careerHub.more.body}
          </span>
          <span className="inline-flex shrink-0 items-center gap-2.5">
            <span className="text-ui font-semibold tracking-button text-white">
              {careerHub.more.cta}
            </span>
            <ArrowIcon />
          </span>
        </ResourceLink>
      </div>
    </section>
  );
};

export default Career;
