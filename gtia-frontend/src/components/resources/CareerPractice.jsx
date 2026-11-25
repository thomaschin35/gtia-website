import ArrowIcon from "../shared/ArrowIcon";
import ResourceLink from "./ResourceLink";
import { careerExtension } from "./resourcesData";

/**
 * Practice — Paper "GTIA Career resources — extension" / Practice (U4-0).
 */
const CareerPractice = () => {
  const { practice } = careerExtension;

  return (
    <section className="career-practice w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-8 pt-[72px] pb-[96px] md:px-16">
        <div className="flex w-full max-w-[1312px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="flex w-full max-w-[560px] shrink-0 flex-col items-start gap-6 text-left">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
                {practice.eyebrow}
              </span>
            </div>
            <h2 className="m-0 font-sans text-h2 font-bold leading-[44px] text-ink">
              {practice.title}
            </h2>
          </div>
          <p className="m-0 w-full max-w-[480px] shrink-0 font-sans text-[18px] font-normal leading-7 text-ink-soft">
            {practice.body}
          </p>
        </div>

        <ResourceLink
          href={practice.workshops.href}
          id="workshops"
          className="flex min-h-[220px] w-full max-w-[1312px] scroll-mt-28 flex-col justify-between gap-7 rounded-[28px] bg-ink px-10 py-9 no-underline"
        >
          <span className="flex max-w-[720px] flex-col gap-4">
            <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-gold">
              {practice.workshops.overline}
            </span>
            <span className="font-sans text-h2 font-bold leading-[44px] tracking-[-0.02em] text-white">
              {practice.workshops.title}
            </span>
            <span className="font-sans text-[18px] font-normal leading-7 text-blue-100">
              {practice.workshops.body}
            </span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="font-sans text-[16px] font-semibold leading-5 tracking-[0.04em] text-gold">
              {practice.workshops.cta}
            </span>
            <ArrowIcon size={16} />
          </span>
        </ResourceLink>

        <div className="flex w-full max-w-[1312px] flex-col gap-6 lg:flex-row">
          {practice.pair.map((card) => (
            <ResourceLink
              key={card.title}
              href={card.href}
              className="flex min-h-[240px] w-full flex-col justify-between gap-7 rounded-[28px] bg-blue-25 px-9 pt-9 pb-8 no-underline lg:w-[644px]"
            >
              <span className="flex max-w-[520px] flex-col gap-4">
                <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-gold">
                  {card.overline}
                </span>
                <span className="font-sans text-[22px] font-semibold leading-7 text-ink">
                  {card.title}
                </span>
                <span className="font-sans text-[16px] font-normal leading-6 text-ink-soft">
                  {card.body}
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="font-sans text-small font-semibold leading-[18px] text-ink">
                  {card.cta}
                </span>
                <ArrowIcon size={16} />
              </span>
            </ResourceLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerPractice;
