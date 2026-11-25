import { Link } from "react-router-dom";
import { careerExtension } from "./resourcesData";

/**
 * Career extension hero — Paper "GTIA Career resources — extension" / Hero (SO-0).
 */
const CareerExtensionHero = () => {
  const { hero } = careerExtension;

  return (
    <section className="career-extension-hero w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-7 px-8 pt-[150px] pb-10 md:px-16">
        <div
          className="flex w-full max-w-[1312px] flex-col items-start justify-center rounded-[28px] bg-blue-25 px-8 py-10 md:px-16"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--color-blue-50) 0%, var(--color-blue) 100%)",
          }}
        >
          <div className="flex w-full max-w-[720px] flex-col items-start gap-4 text-left">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-7 shrink-0 bg-gold" aria-hidden="true" />
              <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-ink-soft">
                {hero.eyebrow}
              </span>
            </div>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2.5"
            >
              <Link
                to={hero.breadcrumbParentHref}
                className="m-0 font-sans text-h3 font-medium leading-7 text-ink-soft no-underline transition-opacity hover:opacity-70"
              >
                {hero.breadcrumbParent}
              </Link>
              <span
                className="font-sans text-h3 font-medium leading-7 text-grey"
                aria-hidden="true"
              >
                /
              </span>
              <span
                aria-current="page"
                className="font-sans text-h3 font-medium leading-7 text-ink"
              >
                {hero.breadcrumbCurrent}
              </span>
            </nav>
            <h1 className="m-0 w-full max-w-full whitespace-normal break-words font-sans text-[40px] font-bold leading-[44px] tracking-[-0.03em] text-ink sm:text-display sm:leading-[72px]">
              {hero.title}
            </h1>
            <p className="m-0 font-sans text-[18px] font-normal leading-7 text-ink-soft">
              {hero.helper}
            </p>
          </div>
        </div>

        <div className="flex w-full max-w-[1312px] flex-col gap-4 rounded-[16px] border-[1.5px] border-gold px-7 py-5 lg:flex-row lg:items-center lg:justify-between">
          <span className="w-full shrink-0 font-sans text-small font-bold leading-[18px] tracking-[0.1em] text-gold lg:w-[180px]">
            {hero.noteLabel}
          </span>
          <p className="m-0 min-w-0 flex-1 font-sans text-[16px] font-normal leading-6 text-ink">
            {hero.note}
          </p>
        </div>
      </div>
    </section>
  );
};

export default CareerExtensionHero;
