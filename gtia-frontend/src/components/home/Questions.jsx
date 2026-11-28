import { Link } from "react-router-dom";
import ArrowIcon from "../shared/ArrowIcon";
import SectionHeading from "../shared/SectionHeading";
import { buttonClass } from "../shared/buttonClass";

const topics = [
  { id: "join", label: "How do I join GTIA?", href: "/resources#join" },
  { id: "career", label: "Finding work as an international student", href: "/resources/career" },
  { id: "community", label: "Finding community on campus", href: "/resources#community" },
  { id: "mentorship", label: "Mentorship & resources", href: "/resources#mentorship" },
];

/**
 * Questions — Paper Questions section (5A-0).
 * Topic links target a future /resources page (hash per topic).
 */
const Questions = () => {
  return (
    <section className="w-full bg-white">
      <div className="page-container py-section">
        <div className="flex w-full flex-col items-start gap-12 rounded-panel bg-panel p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:p-16">
          <div className="flex w-[min(520px,100%)] min-w-0 shrink-0 flex-col items-start gap-[22px] text-left lg:w-auto lg:shrink lg:basis-[520px]">
            <SectionHeading
              size="h1"
              eyebrow="WE'RE HERE FOR YOU"
              title="Have any questions?"
              body="Curious about GTIA, or navigating life as an international student — visas, housing, or just finding your people? Reach out and a member of our team will help you find your way."
            />
            <a
              href="mailto:info@gtiambassadors.com"
              className={buttonClass()}
              data-reveal
            >
              Ask us anything
              <ArrowIcon />
            </a>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-3.5 lg:w-auto lg:basis-[420px]">
            {topics.map((topic) => (
              <Link
                key={topic.id}
                to={topic.href}
                data-reveal
                className="group hover-lift flex items-center justify-between gap-6 rounded-card bg-white px-6 py-5 no-underline"
              >
                <span className="text-item font-semibold text-ink">
                  {topic.label}
                </span>
                <ArrowIcon size={20} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Questions;
