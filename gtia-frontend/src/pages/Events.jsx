import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollBehavior } from "../lib/motion";
import { Nav, Footer } from "../components/home";
import EventIntro from "../components/events/EventIntro";
import EventCarousel from "../components/events/EventCarousel";
import {
  annualEvents,
  workshopEvents,
  internalEvents,
} from "../components/events/eventsData";

const Events = () => {
  const { hash } = useLocation();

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
  }, [hash]);

  return (
    <div className="events min-h-screen bg-white font-sans text-ink">
      <Nav />
      <div className="relative overflow-hidden bg-blue-25">
        {/* Paper Events Band logo — absolute, bleeds into Annual */}
        <div
          data-reveal="scale"
          className="pointer-events-none absolute top-20 -right-8 z-0 hidden size-[min(600px,55vw)] lg:block"
          aria-hidden="true"
        >
          <div className="size-full overflow-hidden rounded-full bg-night">
            <img
              src="/assets/images/home/logo.gif"
              alt=""
              className="size-full object-cover object-center"
            />
          </div>
        </div>
        <EventIntro />
        <EventCarousel
          id="annual-events"
          eyebrow="THIS YEAR"
          title="Annual Events"
          events={annualEvents}
          className="bg-transparent"
          contentClassName="relative z-10 pt-10"
        />
      </div>
      <EventCarousel
        id="workshop-events"
        eyebrow="ON CAMPUS"
        title="Workshop Events"
        events={workshopEvents}
        className="bg-white"
      />
      <EventCarousel
        id="internal-events"
        eyebrow="FOR AMBASSADORS"
        title="Internal Events"
        events={internalEvents}
        className="bg-blue-25"
      />
      <Footer />
    </div>
  );
};

export default Events;
