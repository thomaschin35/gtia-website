import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { scrollBehavior } from "../lib/motion";
import { Nav, Footer } from "../components/home";
import EventIntro from "../components/events/EventIntro";
import EventCarousel from "../components/events/EventCarousel";
import { getEvents } from "../lib/events";
import { useEvents } from "../lib/useEvents";

const Events = () => {
  const { hash } = useLocation();
  const { status, events } = useEvents();
  const { annualEvents, workshopEvents, internalEvents } = useMemo(
    () => ({
      annualEvents: getEvents(events, { category: "annual" }),
      workshopEvents: getEvents(events, { category: "workshop" }),
      internalEvents: getEvents(events, { category: "internal" }),
    }),
    [events]
  );

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start",
      });
    };
    const frame = requestAnimationFrame(scroll);
    const timeout = window.setTimeout(scroll, 100);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
    // Again once the events arrive, because the lists above change height.
  }, [hash, status]);

  return (
    <div className="events min-h-screen bg-white font-sans text-ink">
      <Nav />
      <div className="bg-blue-25">
        <EventIntro />
        <EventCarousel
          id="annual-events"
          eyebrow="THIS YEAR"
          title="Annual Events"
          events={annualEvents}
          status={status}
          className="bg-transparent"
          contentClassName="pt-10"
        />
      </div>
      <EventCarousel
        id="workshop-events"
        eyebrow="ON CAMPUS"
        title="Workshop Events"
        events={workshopEvents}
        status={status}
        className="bg-white"
      />
      <EventCarousel
        id="internal-events"
        eyebrow="FOR AMBASSADORS"
        title="Internal Events"
        events={internalEvents}
        status={status}
        className="bg-blue-25"
      />
      <Footer />
    </div>
  );
};

export default Events;
