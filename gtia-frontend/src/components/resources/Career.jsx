import ArrowIcon from "../shared/ArrowIcon";
import ResourceLink from "./ResourceLink";
import { careerHub } from "./resourcesData";

/**
 * Career hub — Paper "GTIA Resources — Desktop" / Career (KP-0).
 */
const Career = () => {
  return (
    <section id="career" className="career w-full scroll-mt-28 bg-blue-25">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-8 pt-[72px] pb-[96px] md:px-16">
        <div className="flex w-full max-w-[1312px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="flex w-full max-w-[560px] shrink-0 flex-col items-start gap-6 text-left">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
                {careerHub.eyebrow}
              </span>
            </div>
            <h2 className="m-0 font-sans text-h2 font-bold leading-[44px] text-ink">
              {careerHub.title}
            </h2>
          </div>
          <p className="m-0 w-full max-w-[480px] shrink-0 font-sans text-[18px] font-normal leading-7 text-ink-soft">
            {careerHub.body}
          </p>
        </div>

        <div className="flex w-full max-w-[1312px] flex-col gap-6 lg:flex-row">
          {careerHub.cards.map((card) => (
            <article
              key={card.id}
              className="flex min-h-[280px] w-full flex-col justify-between gap-7 rounded-[28px] bg-white px-9 pt-9 pb-8"
            >
              <div className="flex max-w-[480px] flex-col gap-4">
                <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.1em] text-gold">
                  {card.overline}
                </span>
                <h3 className="m-0 font-sans text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-ink">
                  {card.title}
                </h3>
                <p className="m-0 font-sans text-[16px] font-normal leading-6 text-ink-soft">
                  {card.body}
                </p>
              </div>
              <ResourceLink
                href={card.href}
                className="inline-flex w-fit items-center gap-2.5 no-underline"
              >
                <span
                  className={`font-sans text-[15px] font-semibold leading-[18px] tracking-[0.02em] ${card.ctaClass}`}
                >
                  {card.cta}
                </span>
                <ArrowIcon size={16} />
              </ResourceLink>
            </article>
          ))}
        </div>

        <div className="flex w-full max-w-[1312px] flex-col gap-6 border-t border-line pt-2 lg:flex-row lg:gap-12">
          {careerHub.doors.map((door) => (
            <ResourceLink
              key={door.title}
              href={door.href}
              className="flex w-full items-center justify-between gap-4 no-underline transition-opacity hover:opacity-70 lg:w-[405px]"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.1em] text-gold">
                  {door.overline}
                </span>
                <span className="font-sans text-[17px] font-semibold leading-[22px] text-ink">
                  {door.title}
                </span>
              </span>
              <ArrowIcon size={18} />
            </ResourceLink>
          ))}
        </div>

        <ResourceLink
          href={careerHub.more.href}
          className="flex w-full max-w-[1312px] flex-col items-start justify-between gap-6 rounded-[16px] bg-ink px-7 py-[22px] no-underline transition-opacity hover:opacity-95 sm:flex-row sm:items-center"
        >
          <span className="max-w-[640px] font-sans text-[16px] font-normal leading-6 text-blue-100">
            {careerHub.more.body}
          </span>
          <span className="inline-flex shrink-0 items-center gap-2.5">
            <span className="font-sans text-[15px] font-semibold leading-[18px] tracking-[0.04em] text-white">
              {careerHub.more.cta}
            </span>
            <ArrowIcon size={18} />
          </span>
        </ResourceLink>
      </div>
    </section>
  );
};

export default Career;
