import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import SectionHeading from "../shared/SectionHeading";
import ResourceLink from "./ResourceLink";
import { isExternal } from "./links";
import { careerExtension } from "./resourcesData";

/**
 * Official doors — Paper "GTIA Career resources — extension" / Official doors (T5-0).
 */
const CareerOfficialDoors = () => {
  const { doors } = careerExtension;

  return (
    <section id="campus" className="career-doors w-full scroll-mt-28 bg-blue-25">
      <div className="page-container flex flex-col gap-12 py-section">
        <SectionHeading
          split
          eyebrow={doors.eyebrow}
          title={doors.title}
          body={doors.body}
        />

        <div className="flex w-full flex-col gap-6">
          {doors.rows.map((row) => (
            <ResourceLink
              key={row.label}
              href={row.href}
              data-reveal
              className="group hover-lift flex flex-col gap-6 rounded-panel bg-white px-8 py-7 no-underline lg:flex-row lg:items-center"
            >
              <Eyebrow variant="card" className="w-full shrink-0 font-bold lg:w-[180px]">
                {row.label}
              </Eyebrow>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <h3 className="m-0 text-h3 font-semibold text-ink">{row.title}</h3>
                <span className="text-copy text-ink-soft">{row.body}</span>
              </div>
              <ArrowIcon size={16} external={isExternal(row.href)} />
            </ResourceLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerOfficialDoors;
