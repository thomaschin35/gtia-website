import ArrowIcon from "../shared/ArrowIcon";
import ResourceLink from "./ResourceLink";
import { careerExtension } from "./resourcesData";

/**
 * Official doors — Paper "GTIA Career resources — extension" / Official doors (T5-0).
 */
const CareerOfficialDoors = () => {
  const { doors } = careerExtension;

  return (
    <section id="campus" className="career-doors w-full scroll-mt-28 bg-blue-25">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-8 pt-[72px] pb-[96px] md:px-16">
        <div className="flex w-full max-w-[1312px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="flex w-full max-w-[560px] shrink-0 flex-col items-start gap-6 text-left">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
                {doors.eyebrow}
              </span>
            </div>
            <h2 className="m-0 font-sans text-h2 font-bold leading-[44px] text-ink">
              {doors.title}
            </h2>
          </div>
          <p className="m-0 w-full max-w-[480px] shrink-0 font-sans text-[18px] font-normal leading-7 text-ink-soft">
            {doors.body}
          </p>
        </div>

        <div className="flex w-full max-w-[1312px] flex-col gap-6">
          {doors.rows.map((row) => (
            <ResourceLink
              key={row.label}
              href={row.href}
              className="flex flex-col gap-6 rounded-[28px] bg-white px-8 py-7 no-underline transition-opacity hover:opacity-80 lg:flex-row lg:items-center lg:gap-6"
            >
              <span className="w-full shrink-0 font-sans text-small font-bold leading-[18px] tracking-[0.1em] text-gold lg:w-[180px]">
                {row.label}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="font-sans text-h3 font-semibold leading-7 text-ink">
                  {row.title}
                </span>
                <span className="font-sans text-[16px] font-normal leading-6 text-ink-soft">
                  {row.body}
                </span>
              </span>
              <ArrowIcon size={16} />
            </ResourceLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerOfficialDoors;
