import EventCard from "./EventCard";
import { getEvents } from "../../lib/events";
import { useEvents } from "../../lib/useEvents";
import SectionHeading from "../shared/SectionHeading";

/**
 * Upcoming Events — Paper Events section (1I-0): centered heading + 3-card row.
 * Shows the next three events that haven't happened yet, and hides itself
 * rather than show an empty heading when there are none, or none have loaded.
 */
const UpcomingEvents = () => {
  const { events } = useEvents();
  const upcomingEvents = getEvents(events, { upcomingOnly: true, limit: 3 });
  if (upcomingEvents.length === 0) return null;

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
