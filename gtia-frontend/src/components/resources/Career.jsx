import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import SectionHeading from "../shared/SectionHeading";
import { buttonClass } from "../shared/buttonClass";
import { CONTACT_EMAIL } from "../shared/contact";
import ResourceLink from "./ResourceLink";
import { isExternal } from "./links";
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
          subtitle={careerHub.subtitle}
          body={careerHub.body}
        />

        <div className="flex w-full flex-col gap-6 lg:flex-row">
          {careerHub.cards.map((card) => (
            <article
              key={card.id}
              data-reveal
              className="flex min-h-[260px] w-full flex-col justify-between gap-7 rounded-panel bg-white px-6 pt-7 pb-6 md:px-9 md:pt-9 md:pb-8"
            >
              <div className="flex max-w-[480px] flex-col gap-4">
                <Eyebrow variant="card">{card.overline}</Eyebrow>
                <h3 className="m-0 text-title font-bold text-ink">{card.title}</h3>
                <p className="m-0 text-copy text-ink-soft">{card.body}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <ResourceLink
                  href={card.href}
                  className={buttonClass({ variant: card.variant })}
                >
                  {card.cta}
                  <ArrowIcon size={16} external={isExternal(card.href)} />
                </ResourceLink>
                {card.href.startsWith("mailto:") && (
                  <span className="select-all text-small text-meta">
                    {CONTACT_EMAIL}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="grid w-full gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {careerHub.doors.map((door) => (
            <ResourceLink
              key={door.title}
              href={door.href}
              data-reveal
              className="group hover-lift flex min-h-19 items-center justify-between gap-3 rounded-card bg-white px-5 py-3.5 no-underline"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <Eyebrow variant="card">{door.overline}</Eyebrow>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h3 className="m-0 text-item font-semibold text-ink">
                    {door.title}
                  </h3>
                  {door.tag && (
                    <span className="rounded-pill border border-line px-2 py-0.5 text-caption font-medium text-meta">
                      {door.tag}
                    </span>
                  )}
                </div>
              </div>
              <ArrowIcon external={isExternal(door.href)} />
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
