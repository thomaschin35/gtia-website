import ArrowIcon from "../shared/ArrowIcon";
import ResourceLink from "./ResourceLink";
import { help } from "./resourcesData";

/**
 * Help — Paper "GTIA Resources — Desktop" / Help (OQ-0).
 * OIE strip keeps id="visa" for old homepage bookmarks.
 */
const Help = () => {
  return (
    <section id="help" className="help w-full scroll-mt-28 bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 px-8 pb-[104px] md:px-16">
        <ResourceLink
          href={help.oie.href}
          id="visa"
          className="flex w-full max-w-[1312px] scroll-mt-28 flex-col gap-6 rounded-[16px] border-[1.5px] border-gold px-7 py-5 no-underline lg:flex-row lg:items-center lg:justify-between"
        >
          <span className="w-full shrink-0 font-sans text-small font-bold leading-[18px] tracking-[0.1em] text-gold lg:w-[180px]">
            {help.oie.label}
          </span>
          <span className="min-w-0 flex-1 font-sans text-[16px] font-normal leading-6 text-ink">
            {help.oie.body}
          </span>
          <span className="inline-flex w-full shrink-0 items-center justify-start gap-2 lg:w-[140px] lg:justify-end">
            <span className="font-sans text-[15px] font-semibold leading-[18px] tracking-[0.04em] text-ink">
              {help.oie.cta}
            </span>
            <ArrowIcon size={18} />
          </span>
        </ResourceLink>

        <div
          className="flex w-full max-w-[1312px] flex-col items-start gap-8 rounded-[28px] px-8 py-14 lg:flex-row lg:items-center lg:justify-between md:px-16"
          style={{
            backgroundImage:
              "linear-gradient(135deg, var(--color-blue-50) 0%, var(--color-blue-100) 100%)",
          }}
        >
          <div className="flex w-full max-w-[560px] shrink-0 flex-col gap-3.5 text-left">
            <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-gold">
              {help.ask.overline}
            </span>
            <h2 className="m-0 font-sans text-[32px] font-bold leading-10 tracking-[-0.01em] text-ink">
              {help.ask.title}
            </h2>
            <p className="m-0 font-sans text-[18px] font-normal leading-7 text-ink-soft">
              {help.ask.body}
            </p>
          </div>
          <ResourceLink
            href={help.ask.href}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-pill bg-ink px-8 py-[15px] no-underline transition-transform hover:scale-[1.03]"
          >
            <span className="font-sans text-[16px] font-semibold leading-5 tracking-[0.03em] text-white">
              {help.ask.cta}
            </span>
            <ArrowIcon size={18} />
          </ResourceLink>
        </div>
      </div>
    </section>
  );
};

export default Help;
