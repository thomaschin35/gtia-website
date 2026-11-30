import { missionCards } from "./missionData";
import SectionHeading from "../shared/SectionHeading";
import { asset } from "@/lib/asset";

/**
 * Our Mission — from Paper "GTIA About — Desktop" / Our Mission.
 */
const Mission = () => {
  return (
    <section id="mission" className="w-full scroll-mt-28 bg-blue-25">
      <div className="page-container flex flex-col items-center gap-12 py-section">
        <SectionHeading align="center" title="Our Mission" />

        <div className="flex w-full flex-col items-center justify-center gap-6 lg:flex-row lg:items-stretch">
          {missionCards.map((card) => {
            return (
              <article
                key={card.id}
                data-reveal
                className="flex min-h-[440px] w-full max-w-[420px] flex-none flex-col items-center gap-6 rounded-panel bg-white px-7 pt-8 pb-10 shadow-soft lg:w-[420px] lg:max-w-full lg:flex-1"
              >
                <div className="flex size-[88px] shrink-0 items-center justify-center ">
                  <img src={asset(card.icon)} alt={card.title} className="w-full h-full object-contain" />
                </div>

                <div className="flex flex-col items-center gap-1 text-center">
                  <h3 className="m-0 text-title font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="m-0 text-body font-semibold leading-6 text-ink">
                    {card.subtitle}
                  </p>
                </div>

                <div className="flex w-full max-w-[252px] flex-col gap-4">
                  {card.description.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="m-0 text-center text-copy text-ink-soft"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Mission;
