import { committees } from "./committeesData";
import CommitteePostcard from "./CommitteePostcard";
import SectionHeading from "../shared/SectionHeading";

const firstRow = committees.slice(0, 3);
const secondRow = committees.slice(3);

/**
 * Our Committees — from Paper "GTIA About — Desktop" / Committees (8G-0).
 * 3+2 postcard grid; each card flips via KokonutUI CardFlip.
 */
const Committees = () => {
  return (
    <section id="committees" className="w-full scroll-mt-28 bg-blue-25">
      <div className="page-container flex flex-col items-center gap-12 py-section">
        <SectionHeading
          align="center"
          title="Our Committees"
          body="Hover or tap a card to flip the postcard"
          bodyClassName="text-small"
        />

        <div className="flex w-full flex-col items-center gap-6">
          <div className="flex w-full flex-wrap items-stretch justify-center gap-6 lg:flex-nowrap">
            {firstRow.map((committee) => (
              <CommitteePostcard key={committee.id} committee={committee} />
            ))}
          </div>
          <div className="flex w-full flex-wrap items-stretch justify-center gap-6 lg:flex-nowrap">
            {secondRow.map((committee) => (
              <CommitteePostcard key={committee.id} committee={committee} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Committees;
