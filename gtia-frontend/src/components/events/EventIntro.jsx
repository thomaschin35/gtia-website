import SectionHeading from "../shared/SectionHeading";

/**
 * Events intro — compact page title on the shared blue-25 Events Band
 * (logo lives on the parent band in Events.jsx so it can bleed into Annual).
 */
const EventIntro = () => {
  return (
    <section className="event-intro relative z-10 w-full">
      <div className="page-container pt-nav pb-6">
        <SectionHeading
          as="h1"
          size="h1"
          title="Events"
          body="Annual celebrations, workshops, and ambassador socials — all year round."
          bodyClassName="max-w-[480px]"
        />
      </div>
    </section>
  );
};

export default EventIntro;
