import { Link } from "react-router-dom";
import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";

const jumpLinks = {
  featured: {
    href: "/resources#career",
    overline: "01  ·  NAVIGATING THE BIGGEST HURDLE",
    title: "Career",
    body: "Internships, full-time, and how international students actually find work at Tech.",
    cta: "Go to this section",
  },
  stack: [
    {
      href: "/resources#community",
      number: "02",
      title: "Finding community on campus",
      subtitle: "Orgs, socials, and people who get it",
    },
    {
      href: "/resources#mentorship",
      number: "03",
      title: "Mentorship",
      subtitle: "Connect with someone who has walked in your shoes.",
    },
    {
      href: "/resources#join",
      number: "04",
      title: "Join GTIA",
      subtitle: "Apply, meet us, and become an ambassador",
    },
  ],
};

/**
 * Resources hero — Paper "GTIA Resources — Desktop" / Hero.
 * Gradient banner + Career featured jump card + three-row stack.
 */
const ResourcesHero = () => {
  return (
    <section className="resources-hero w-full bg-white">
      <div className="page-container flex flex-col gap-7 pt-nav pb-10">
        <div className="w-full rounded-panel bg-banner px-8 py-10 md:px-16">
          <div className="flex w-full max-w-[720px] flex-col items-start gap-6 text-left">
            <Eyebrow data-reveal>RESOURCES</Eyebrow>
            <p data-reveal className="m-0 text-h3 font-medium text-ink-soft">
              For international students
            </p>
            <h1
              data-reveal
              className="m-0 w-full break-words text-display font-bold text-ink"
            >
              START HERE.
            </h1>
            <p data-reveal className="m-0 text-body text-ink-soft">
              Pick a path — or skip to the section you need.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-6 lg:flex-row">
          <Link
            to={jumpLinks.featured.href}
            data-reveal
            className="group hover-lift flex min-h-[280px] w-full flex-col justify-between gap-7 rounded-panel bg-ink px-10 py-9 no-underline"
          >
            <div className="flex w-full max-w-[480px] flex-col gap-4">
              <Eyebrow variant="card" onDark>
                {jumpLinks.featured.overline}
              </Eyebrow>
              <span className="text-h2 font-bold text-white">
                {jumpLinks.featured.title}
              </span>
              <span className="text-body text-blue-100">
                {jumpLinks.featured.body}
              </span>
            </div>
            <span className="inline-flex items-center gap-2.5">
              <span className="text-copy font-semibold tracking-button text-white">
                {jumpLinks.featured.cta}
              </span>
              <ArrowIcon />
            </span>
          </Link>

          <div className="flex w-full flex-col justify-between gap-6">
            {jumpLinks.stack.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                data-reveal
                className="group hover-lift flex items-center justify-between gap-6 rounded-card bg-blue-25 px-7 py-5 no-underline"
              >
                <span className="flex min-w-0 items-center gap-[18px]">
                  <span className="w-9 shrink-0 text-small font-semibold tracking-label text-gold-text">
                    {item.number}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-item font-semibold text-ink">
                      {item.title}
                    </span>
                    <span className="text-small text-ink-soft">
                      {item.subtitle}
                    </span>
                  </span>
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

export default ResourcesHero;
