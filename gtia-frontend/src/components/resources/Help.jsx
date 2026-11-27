import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import { buttonClass } from "../shared/buttonClass";
import ResourceLink from "./ResourceLink";
import { help } from "./resourcesData";

/**
 * Help — Paper "GTIA Resources — Desktop" / Help (OQ-0).
 * OIE strip keeps id="visa" for old homepage bookmarks.
 */
const Help = () => {
  return (
    <section id="help" className="help w-full scroll-mt-28 bg-white">
      {/* No top padding: this continues the white Join section above. */}
      <div className="page-container flex flex-col gap-6 pb-section">
        <ResourceLink
          href={help.oie.href}
          id="visa"
          data-reveal
          className="group hover-lift flex w-full scroll-mt-28 flex-col gap-6 rounded-card border-[1.5px] border-gold px-7 py-5 no-underline lg:flex-row lg:items-center lg:justify-between"
        >
          <Eyebrow variant="card" className="w-full shrink-0 font-bold lg:w-[180px]">
            {help.oie.label}
          </Eyebrow>
          <span className="min-w-0 flex-1 text-copy text-ink">{help.oie.body}</span>
          <span className="inline-flex w-full shrink-0 items-center justify-start gap-2 lg:w-[140px] lg:justify-end">
            <span className="text-ui font-semibold tracking-button text-ink">
              {help.oie.cta}
            </span>
            <ArrowIcon />
          </span>
        </ResourceLink>

        <div
          data-reveal
          className="flex w-full flex-col items-start gap-8 rounded-panel bg-panel px-8 py-14 md:px-16 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex w-full max-w-[560px] shrink-0 flex-col gap-4 text-left">
            <Eyebrow variant="card">{help.ask.overline}</Eyebrow>
            <h2 className="m-0 text-h2 font-bold text-ink">{help.ask.title}</h2>
            <p className="m-0 text-body text-ink-soft">{help.ask.body}</p>
          </div>
          <ResourceLink
            href={help.ask.href}
            className={buttonClass({ className: "shrink-0" })}
          >
            {help.ask.cta}
            <ArrowIcon />
          </ResourceLink>
        </div>
      </div>
    </section>
  );
};

export default Help;
