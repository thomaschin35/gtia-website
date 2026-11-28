import { Link } from "react-router-dom";
import Eyebrow from "../shared/Eyebrow";
import { careerExtension } from "./resourcesData";

/**
 * Career extension hero — Paper "GTIA Career resources — extension" / Hero (SO-0).
 */
const CareerExtensionHero = () => {
  const { hero } = careerExtension;

  return (
    <section className="career-extension-hero w-full bg-white">
      <div className="page-container flex flex-col gap-7 pt-nav pb-10">
        <div className="w-full rounded-panel bg-banner px-8 py-10 md:px-16">
          <div className="flex w-full max-w-[720px] flex-col items-start gap-6 text-left">
            <Eyebrow data-reveal>{hero.eyebrow}</Eyebrow>
            <nav
              data-reveal
              aria-label="Breadcrumb"
              className="flex items-center gap-2.5 text-h3 font-medium"
            >
              <Link
                to={hero.breadcrumbParentHref}
                className="-my-2 py-2 text-ink-soft no-underline transition-opacity hover:opacity-70"
              >
                {hero.breadcrumbParent}
              </Link>
              <span className="text-grey" aria-hidden="true">
                /
              </span>
              <span aria-current="page" className="text-ink">
                {hero.breadcrumbCurrent}
              </span>
            </nav>
            <h1
              data-reveal
              className="m-0 w-full break-words text-display font-bold text-ink"
            >
              {hero.title}
            </h1>
            <p data-reveal className="m-0 text-body text-ink-soft">
              {hero.helper}
            </p>
          </div>
        </div>

        <div
          data-reveal
          className="flex w-full flex-col gap-6 rounded-card border-[1.5px] border-gold px-7 py-5 lg:flex-row lg:items-center lg:justify-between"
        >
          <Eyebrow variant="card" className="w-full shrink-0 font-bold lg:w-[180px]">
            {hero.noteLabel}
          </Eyebrow>
          <p className="m-0 min-w-0 flex-1 text-copy text-ink">{hero.note}</p>
        </div>
      </div>
    </section>
  );
};

export default CareerExtensionHero;
