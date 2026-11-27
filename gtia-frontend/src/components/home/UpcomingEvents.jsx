import EventCard from "./EventCard";
import { upcomingEvents } from "./eventsData";
import SectionHeading from "../shared/SectionHeading";

/**
 * Upcoming Events — Paper Events section (1I-0): centered heading + 3-card row.
 */
const UpcomingEvents = () => {
  return (
    <section className="w-full bg-blue-25">
      <div className="page-container flex flex-col items-center gap-12 py-section">
        <SectionHeading
          size="h1"
          align="center"
          eyebrow="WHAT'S HAPPENING"
          title="Upcoming Events"
        />

        <div className="flex w-full flex-wrap items-stretch justify-center gap-7">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} data-reveal {...event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
