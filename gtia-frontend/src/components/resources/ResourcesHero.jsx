import { Link } from "react-router-dom";
import ArrowIcon from "../shared/ArrowIcon";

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
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-7 px-8 pt-[150px] pb-10 md:px-16">
        <div
          className="flex w-full max-w-[1312px] flex-col items-start justify-center rounded-[28px] bg-blue-25 px-8 py-10 md:px-16"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--color-blue-50) 0%, var(--color-blue) 100%)",
          }}
        >
          <div className="flex w-full max-w-[720px] flex-col items-start gap-6 text-left">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
                RESOURCES
              </span>
            </div>
            <p className="m-0 font-sans text-h3 font-medium leading-7 text-ink-soft">
              For international students
            </p>
            <h1 className="m-0 w-full max-w-full whitespace-normal break-words font-sans text-[40px] font-bold leading-[44px] tracking-[-0.03em] text-ink sm:text-display sm:leading-[72px]">
              START HERE.
            </h1>
            <p className="m-0 font-sans text-[18px] font-normal leading-7 text-ink-soft">
              Pick a path — or skip to the section you need.
            </p>
          </div>
        </div>

        <div className="flex w-full max-w-[1312px] flex-col gap-6 lg:flex-row">
          <Link
            to={jumpLinks.featured.href}
            className="flex min-h-[280px] w-full shrink-0 flex-col justify-between gap-7 rounded-[28px] bg-ink px-10 py-9 no-underline transition-transform hover:scale-[1.01] lg:w-[640px]"
          >
            <div className="flex w-full max-w-[480px] flex-col gap-4">
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-gold">
                {jumpLinks.featured.overline}
              </span>
              <span className="font-sans text-h2 font-bold leading-[44px] tracking-[-0.02em] text-white">
                {jumpLinks.featured.title}
              </span>
              <span className="font-sans text-[18px] font-normal leading-7 text-blue-100">
                {jumpLinks.featured.body}
              </span>
            </div>
            <span className="inline-flex items-center gap-2.5">
              <span className="font-sans text-[16px] font-semibold leading-5 tracking-[0.04em] text-white">
                {jumpLinks.featured.cta}
              </span>
              <ArrowIcon size={18} />
            </span>
          </Link>

          <div className="flex w-full flex-col justify-between gap-6 lg:w-[648px]">
            {jumpLinks.stack.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="flex items-center justify-between gap-6 rounded-[16px] bg-blue-25 px-7 py-[22px] no-underline transition-shadow hover:shadow-[0_8px_24px_rgba(1,50,75,0.08)]"
              >
                <span className="flex min-w-0 items-center gap-[18px]">
                  <span className="w-9 shrink-0 font-sans text-small font-semibold leading-[18px] tracking-[0.08em] text-gold">
                    {item.number}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-sans text-[17px] font-semibold leading-[22px] text-ink">
                      {item.title}
                    </span>
                    <span className="font-sans text-small font-normal leading-[18px] text-ink-soft">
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
