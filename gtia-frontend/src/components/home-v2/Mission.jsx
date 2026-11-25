import { Link } from "react-router-dom";

/**
 * Mission — from Paper "GTIA Homepage — Desktop" / Mission (13-0).
 * Left copy (620px, items-start) + right image panel (468×360, radius-lg).
 */
const Mission = () => {
  return (
    <section className="w-full bg-white">
      {/* Paper: py-104 · px-64 · gap-72 · flex · items-center · justify-between */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-8 py-[104px] md:px-16 lg:flex-row lg:items-center lg:justify-between lg:gap-[72px]">
        {/* Copy — Paper: w-620 · flex-col · items-start · gap-28 */}
        <div className="flex w-full max-w-[620px] min-w-0 shrink-0 flex-col items-start gap-7 text-left">
          <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-gt-gold">
            OUR MISSION
          </span>

          {/* Paper: 46px / 54px / tracking -0.01em / bold */}
          <h2 className="m-0 w-full max-w-full whitespace-normal break-words font-sans text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-ink sm:text-[40px] sm:leading-[48px] lg:text-[46px] lg:leading-[54px]">
            Bringing Georgia Tech to the world, and the world to Georgia&nbsp;Tech.
          </h2>

          <Link
            to="/about"
            className="inline-flex items-center gap-3 font-sans text-[16px] font-semibold leading-[20px] tracking-[0.06em] text-ink no-underline transition-opacity hover:opacity-70"
          >
            ABOUT US
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle
                cx="12"
                cy="12"
                r="11"
                stroke="var(--color-gold)"
                strokeWidth="1.5"
              />
              <path
                d="M9 12h6M12 9l3 3-3 3"
                stroke="var(--color-ink)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Image panel — Paper: 468×360 · rounded-lg · gradient placeholder */}
        <div
          className="h-[240px] w-full shrink-0 rounded-lg sm:h-[300px] lg:ml-auto lg:h-[360px] lg:w-[468px]"
          style={{
            backgroundImage:
              "linear-gradient(145deg, var(--color-blue-100) 0%, var(--color-blue) 100%)",
          }}
          role="img"
          aria-label="Mission visual placeholder"
        />
      </div>
    </section>
  );
};

export default Mission;
