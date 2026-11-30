import { cn } from "@/lib/utils";
import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import SectionHeading from "../shared/SectionHeading";
import { CONTACT_EMAIL } from "../shared/contact";
import ResourceLink from "./ResourceLink";
import { isExternal } from "./links";
import { community } from "./resourcesData";
import { asset } from "@/lib/asset";

const cardShell =
  "group hover-lift flex min-h-[240px] w-full flex-col justify-between gap-7 rounded-panel p-8 no-underline";

/**
 * Community — Paper "GTIA Resources — Desktop" / Community (M8-0).
 */
const Community = () => {
  return (
    <section id="community" className="community w-full scroll-mt-28 bg-white">
      <div className="page-container flex flex-col gap-12 py-section">
        <SectionHeading
          eyebrow={community.eyebrow}
          title={community.title}
          subtitle={community.subtitle}
          body={community.body}
          bodyClassName="max-w-[760px]"
        />

        <div className="flex w-full flex-col gap-6">
          <ResourceLink
            href={community.postcard.href}
            data-reveal
            className="group hover-lift overflow-hidden rounded-panel bg-white no-underline"
          >
            <img
              src={asset(community.postcard.image)}
              alt={community.postcard.imageAlt}
              className="h-[220px] w-full object-cover"
            />
            <div className="flex flex-col gap-4 p-8">
              <Eyebrow variant="card">{community.postcard.overline}</Eyebrow>
              <h3 className="m-0 text-title font-bold text-ink">
                {community.postcard.title}
              </h3>
              <span className="max-w-[720px] text-copy text-ink-soft">
                {community.postcard.body}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-small font-semibold text-gold-text">
                  {community.postcard.cta}
                </span>
                <ArrowIcon
                  size={16}
                  external={isExternal(community.postcard.href)}
                />
              </span>
            </div>
          </ResourceLink>

          <div className="flex flex-col gap-6">
            {community.grid.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="flex flex-col gap-6 lg:flex-row"
              >
                {row.map((card) => {
                  const ink = card.variant === "ink";
                  return (
                    <ResourceLink
                      key={card.title}
                      href={card.href}
                      data-reveal
                      className={cn(
                        cardShell,
                        ink ? "bg-ink" : "border border-line bg-white"
                      )}
                    >
                      <div className="flex max-w-[580px] flex-col gap-4">
                        <Eyebrow variant="card" onDark={ink}>
                          {card.overline}
                        </Eyebrow>
                        <h3
                          className={cn(
                            "m-0 text-h3 font-bold",
                            ink ? "text-white" : "text-ink"
                          )}
                        >
                          {card.title}
                        </h3>
                        <span
                          className={cn(
                            "text-copy",
                            ink ? "text-blue-100" : "text-ink-soft"
                          )}
                        >
                          {card.body}
                        </span>
                      </div>
                      <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={cn(
                              "text-small font-semibold",
                              ink ? "text-gold" : "text-gold-text"
                            )}
                          >
                            {card.cta}
                          </span>
                          <ArrowIcon
                            size={16}
                            external={isExternal(card.href)}
                          />
                        </span>
                        {card.href.startsWith("mailto:") && (
                          <span
                            className={cn(
                              "text-small",
                              ink ? "text-blue-100" : "text-meta"
                            )}
                          >
                            {CONTACT_EMAIL}
                          </span>
                        )}
                      </span>
                    </ResourceLink>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
