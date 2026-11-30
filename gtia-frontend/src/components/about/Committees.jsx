import { useState } from "react";
import { committees } from "./committeesData";
import CommitteePanel from "./CommitteePanel";
import { keepOnScreen } from "./keepOnScreen";
import SectionHeading from "../shared/SectionHeading";

/**
 * Our Committees — an expanding photo gallery. One panel is always open:
 * stacked on phones and tablets, side by side on large screens.
 */
const Committees = () => {
  const [activeId, setActiveId] = useState(committees[0].id);

  const open = (id, panel) => {
    if (id === activeId) return;
    keepOnScreen(panel, () => setActiveId(id));
  };

  return (
    <section id="committees" className="w-full scroll-mt-28 bg-blue-25">
      <div className="page-container flex flex-col items-center gap-12 py-section">
        <SectionHeading
          align="center"
          title="Our Committees"
          body="Choose a committee to see what it does"
          bodyClassName="text-small"
        />

        <div
          data-reveal
          className="@container flex w-full flex-col gap-3 lg:h-130 lg:flex-row"
        >
          {committees.map((committee) => (
            <CommitteePanel
              key={committee.id}
              committee={committee}
              active={committee.id === activeId}
              onOpen={(panel) => open(committee.id, panel)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Committees;
