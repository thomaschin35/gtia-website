import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import SectionHeading from "../shared/SectionHeading";
import ResourceLink from "./ResourceLink";
import { isExternal } from "./links";
import { careerExtension } from "./resourcesData";

/**
 * Practice — Paper "GTIA Career resources — extension" / Practice (U4-0).
 */
const CareerPractice = () => {
  const { practice } = careerExtension;

  return (
    <section className="career-practice w-full bg-white">
      <div className="page-container flex flex-col gap-12 py-section">
        <SectionHeading
          split
          eyebrow={practice.eyebrow}
          title={practice.title}
          body={practice.body}
        />

        <ResourceLink
          href={practice.workshops.href}
          id="workshops"
          data-reveal
          className="group hover-lift flex min-h-[220px] w-full scroll-mt-28 flex-col justify-between gap-7 rounded-panel bg-ink px-5 py-8 no-underline md:px-10 md:py-9"
        >
          <div className="flex max-w-[720px] flex-col gap-4">
            <Eyebrow variant="card" onDark>
              {practice.workshops.overline}
            </Eyebrow>
            <h3 className="m-0 break-words text-h2 font-bold text-white">
              {practice.workshops.title}
            </h3>
            <span className="text-body text-blue-100">
              {practice.workshops.body}
            </span>
          </div>
          <span className="inline-flex items-center gap-2">
            <span className="text-copy font-semibold tracking-button text-gold">
              {practice.workshops.cta}
            </span>
            <ArrowIcon size={16} external={isExternal(practice.workshops.href)} />
          </span>
        </ResourceLink>

        <div className="flex w-full flex-col gap-6 lg:flex-row">
          {practice.pair.map((card) => (
            <ResourceLink
              key={card.title}
              href={card.href}
              data-reveal
              className="group hover-lift flex min-h-[240px] w-full flex-col justify-between gap-7 rounded-panel bg-blue-25 px-9 pt-9 pb-8 no-underline"
            >
              <div className="flex max-w-[520px] flex-col gap-4">
                <Eyebrow variant="card">{card.overline}</Eyebrow>
                <h3 className="m-0 text-h3 font-semibold text-ink">{card.title}</h3>
                <span className="text-copy text-ink-soft">{card.body}</span>
              </div>
              <span className="inline-flex items-center gap-2">
                <span className="text-small font-semibold text-ink">{card.cta}</span>
                <ArrowIcon size={16} external={isExternal(card.href)} />
              </span>
            </ResourceLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerPractice;
