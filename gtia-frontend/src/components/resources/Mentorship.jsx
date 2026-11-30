import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import SectionHeading from "../shared/SectionHeading";
import { buttonClass } from "../shared/buttonClass";
import { CONTACT_EMAIL } from "../shared/contact";
import ResourceLink from "./ResourceLink";
import { mentorship } from "./resourcesData";
import { asset } from "@/lib/asset";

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
      <div className="page-container flex flex-col gap-12 py-section">
        <SectionHeading
          eyebrow={mentorship.eyebrow}
          title={mentorship.title}
          subtitle={mentorship.subtitle}
          body={mentorship.body}
        />

        <div
          data-reveal
          className="flex min-h-[280px] w-full flex-col overflow-hidden rounded-panel bg-white lg:flex-row"
        >
          <img
            src={asset(mentorship.image)}
            alt={mentorship.imageAlt}
            className="h-[280px] w-full shrink-0 object-cover object-[40%_30%] lg:w-[320px]"
          />
          <div className="flex flex-1 flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-8">
            <div className="flex max-w-[560px] flex-col gap-4">
              <Eyebrow variant="card">{mentorship.overline}</Eyebrow>
              <h3 className="m-0 text-title font-bold text-ink">
                {mentorship.cardTitle}
              </h3>
              <p className="m-0 text-copy text-ink-soft">{mentorship.cardBody}</p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2.5 lg:items-center">
              <ResourceLink
                href={mentorship.href}
                className={buttonClass({ className: "whitespace-nowrap" })}
              >
                {mentorship.cta}
                <ArrowIcon />
              </ResourceLink>
              <span className="select-all text-small text-meta">
                {CONTACT_EMAIL}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mentorship;
