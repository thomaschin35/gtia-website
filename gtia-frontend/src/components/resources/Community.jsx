import ArrowIcon from "../shared/ArrowIcon";
import ResourceLink from "./ResourceLink";
import { community } from "./resourcesData";

const cardShell =
  "flex min-h-[240px] w-full flex-col justify-between gap-7 rounded-[28px] p-8 no-underline lg:w-[644px]";

/**
 * Community — Paper "GTIA Resources — Desktop" / Community (M8-0).
 */
const Community = () => {
  return (
    <section id="community" className="community w-full scroll-mt-28 bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-8 pt-[72px] pb-[96px] md:px-16">
        <div className="flex w-full max-w-[1312px] flex-col items-start gap-6 text-left">
          <div className="flex items-center gap-2.5">
            <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
            <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
              {community.eyebrow}
            </span>
          </div>
          <h2 className="m-0 font-sans text-h2 font-bold leading-[44px] text-ink">
            {community.title}
          </h2>
          <p className="m-0 w-full max-w-[760px] font-sans text-[18px] font-normal leading-7 text-ink-soft">
            {community.body}
          </p>
        </div>

        <div className="flex w-full max-w-[1312px] flex-col gap-6">
          <ResourceLink
            href={community.postcard.href}
            className="overflow-hidden rounded-[28px] bg-white no-underline"
          >
            <img
              src={community.postcard.image}
              alt={community.postcard.imageAlt}
              className="h-[220px] w-full object-cover"
            />
            <div className="flex flex-col gap-4 p-8">
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.1em] text-gold">
                {community.postcard.overline}
              </span>
              <span className="font-sans text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-ink">
                {community.postcard.title}
              </span>
              <span className="max-w-[720px] font-sans text-[16px] font-normal leading-6 text-ink-soft">
                {community.postcard.body}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="font-sans text-small font-semibold leading-[18px] text-gold">
                  {community.postcard.cta}
                </span>
                <ArrowIcon size={16} />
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
                      className={`${cardShell} ${
                        ink ? "bg-ink" : "border border-line bg-white"
                      }`}
                    >
                      <span className="flex max-w-[580px] flex-col gap-4">
                        <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.1em] text-gold">
                          {card.overline}
                        </span>
                        <span
                          className={`font-sans text-[22px] font-bold leading-7 tracking-[-0.02em] ${
                            ink ? "text-white" : "text-ink"
                          }`}
                        >
                          {card.title}
                        </span>
                        <span
                          className={`font-sans text-[16px] font-normal leading-6 ${
                            ink ? "text-blue-100" : "text-ink-soft"
                          }`}
                        >
                          {card.body}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <span className="font-sans text-small font-semibold leading-[18px] text-gold">
                          {card.cta}
                        </span>
                        <ArrowIcon size={16} />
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
