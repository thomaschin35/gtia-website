import ArrowIcon from "../shared/ArrowIcon";
import ResourceLink from "./ResourceLink";
import { mentorship } from "./resourcesData";

/**
 * Mentorship — Paper "GTIA Resources — Desktop" / Mentorship (N7-0).
 * Mentee signup only; ambassadors are the mentors.
 */
const Mentorship = () => {
  return (
    <section
      id="mentorship"
      className="mentorship w-full scroll-mt-28 bg-blue-25"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-8 pt-[72px] pb-[96px] md:px-16">
        <div className="flex w-full max-w-[1312px] flex-col items-start gap-6 text-left">
          <div className="flex items-center gap-2.5">
            <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
            <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
              {mentorship.eyebrow}
            </span>
          </div>
          <h2 className="m-0 font-sans text-h2 font-bold leading-[44px] text-ink">
            {mentorship.title}
          </h2>
          <p className="m-0 w-full max-w-[640px] font-sans text-[18px] font-normal leading-7 text-ink-soft">
            {mentorship.body}
          </p>
        </div>

        <div className="flex min-h-[280px] w-full max-w-[1312px] flex-col overflow-hidden rounded-[28px] bg-white lg:flex-row">
          <img
            src={mentorship.image}
            alt={mentorship.imageAlt}
            className="h-[280px] w-full shrink-0 object-cover object-[40%_30%] lg:w-[320px]"
          />
          <div className="flex flex-1 flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-8">
            <div className="flex max-w-[560px] flex-col gap-4">
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.1em] text-gold">
                {mentorship.overline}
              </span>
              <h3 className="m-0 font-sans text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-ink">
                {mentorship.cardTitle}
              </h3>
              <p className="m-0 font-sans text-[16px] font-normal leading-6 text-ink-soft">
                {mentorship.cardBody}
              </p>
            </div>
            <ResourceLink
              href={mentorship.href}
              className="inline-flex w-fit shrink-0 items-center justify-center gap-2.5 rounded-pill bg-ink px-[26px] py-[14px] no-underline transition-transform hover:scale-[1.03]"
            >
              <span className="whitespace-nowrap font-sans text-[15px] font-semibold leading-[18px] tracking-[0.04em] text-white">
                {mentorship.cta}
              </span>
              <ArrowIcon size={16} />
            </ResourceLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mentorship;
