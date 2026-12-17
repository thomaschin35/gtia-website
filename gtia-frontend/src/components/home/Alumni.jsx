import { alumniLogos, sponsors } from "./alumniData";
import Eyebrow from "../shared/Eyebrow";
import { asset } from "@/lib/asset";

/**
 * Alumni + Sponsors — Paper Alumni section (36-0).
 * PNG logos in the Paper row; an entry without a logo falls back to a wordmark.
 * Sponsor marks are the existing PNGs only (no cards or labels).
 */
const Alumni = () => {
  return (
    <section className="w-full border-t border-line bg-blue-25">
      <div className="page-container flex flex-col items-center gap-12 py-section">
        <Eyebrow variant="centered" data-reveal>
          OUR ALUMNI ARE AT
        </Eyebrow>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {alumniLogos.map((item) =>
            item.logo ? (
              <img
                key={item.id}
                data-reveal
                src={asset(item.logo)}
                alt={item.name}
                className="h-16 w-auto max-w-[240px] object-contain sm:h-20"
              />
            ) : (
              <span
                key={item.id}
                data-reveal
                className="text-h2 font-semibold text-ink"
              >
                {item.name}
              </span>
            )
          )}
        </div>

        <div className="flex w-full max-w-[760px] flex-col items-center gap-7 border-t border-line pt-12">
          <Eyebrow variant="centered" data-reveal>
            OUR SPONSORS
          </Eyebrow>

          <div className="flex flex-wrap items-center justify-center gap-12">
            {sponsors.map((sponsor) => (
              <img
                key={sponsor.id}
                data-reveal
                src={asset(sponsor.logo)}
                alt={sponsor.name}
                className="h-16 w-auto max-h-20 max-w-[220px] object-contain sm:h-20"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Alumni;
