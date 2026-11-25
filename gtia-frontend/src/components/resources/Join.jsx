import ArrowIcon from "../shared/ArrowIcon";
import ResourceLink from "./ResourceLink";
import { join } from "./resourcesData";

/**
 * Join GTIA — Paper "GTIA Resources — Desktop" / Join GTIA (NY-0).
 */
const Join = () => {
  return (
    <section id="join" className="join w-full scroll-mt-28 bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-8 pt-[72px] pb-[96px] md:px-16">
        <div className="flex w-full max-w-[1312px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="flex w-full max-w-[640px] shrink-0 flex-col items-start gap-6 text-left">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
                {join.eyebrow}
              </span>
            </div>
            <h2 className="m-0 font-sans text-h2 font-bold leading-[44px] text-ink">
              {join.title}
            </h2>
          </div>
          <p className="m-0 w-full max-w-[420px] shrink-0 font-sans text-[18px] font-normal leading-7 text-ink-soft">
            {join.body}
          </p>
        </div>

        <div className="flex w-full max-w-[1312px] flex-col gap-6 lg:flex-row">
          {join.steps.map((step) => (
            <article
              key={step.number}
              className="flex w-full flex-col gap-6 rounded-[28px] bg-blue-25 p-8 lg:w-[421px]"
            >
              <span className="font-sans text-[42px] font-bold leading-[44px] tracking-[-0.03em] text-gold">
                {step.number}
              </span>
              <h3 className="m-0 font-sans text-[22px] font-bold leading-7 text-ink">
                {step.title}
              </h3>
              <p className="m-0 font-sans text-[16px] font-normal leading-6 text-ink-soft">
                {step.body}
              </p>
            </article>
          ))}
        </div>

        <div className="flex w-full max-w-[1312px] justify-start">
          <ResourceLink
            href={join.href}
            className="inline-flex items-center justify-center gap-2.5 rounded-pill bg-ink px-[34px] py-[15px] no-underline transition-transform hover:scale-[1.03]"
          >
            <span className="font-sans text-[16px] font-semibold leading-5 tracking-[0.04em] text-white">
              {join.cta}
            </span>
            <ArrowIcon size={18} />
          </ResourceLink>
        </div>
      </div>
    </section>
  );
};

export default Join;
