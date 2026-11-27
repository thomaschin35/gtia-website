import ArrowIcon from "../shared/ArrowIcon";
import SectionHeading from "../shared/SectionHeading";
import { buttonClass } from "../shared/buttonClass";
import ResourceLink from "./ResourceLink";
import { join } from "./resourcesData";

/**
 * Join GTIA — Paper "GTIA Resources — Desktop" / Join GTIA (NY-0).
 */
const Join = () => {
  return (
    <section id="join" className="join w-full scroll-mt-28 bg-white">
      <div className="page-container flex flex-col gap-12 py-section">
        <SectionHeading
          split
          eyebrow={join.eyebrow}
          title={join.title}
          body={join.body}
          bodyClassName="max-w-[420px]"
        />

        <div className="flex w-full flex-col gap-6 lg:flex-row">
          {join.steps.map((step) => (
            <article
              key={step.number}
              data-reveal
              className="flex w-full flex-col gap-6 rounded-panel bg-blue-25 p-8"
            >
              <span className="text-h1 font-bold text-gold-text">{step.number}</span>
              <h3 className="m-0 text-h3 font-bold text-ink">{step.title}</h3>
              <p className="m-0 text-copy text-ink-soft">{step.body}</p>
            </article>
          ))}
        </div>

        <ResourceLink href={join.href} className={buttonClass()} data-reveal>
          {join.cta}
          <ArrowIcon />
        </ResourceLink>
      </div>
    </section>
  );
};

export default Join;
