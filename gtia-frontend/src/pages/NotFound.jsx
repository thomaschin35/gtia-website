import { Link } from "react-router-dom";
import { Nav, Footer } from "../components/home";
import SectionHeading from "../components/shared/SectionHeading";
import { buttonClass } from "../components/shared/buttonClass";

/**
 * Catch-all for unknown URLs. Reuses the existing page chrome and button
 * styles so a mistyped link still lands somewhere with navigation.
 */
const NotFound = () => {
  return (
    <div className="not-found min-h-screen bg-white font-sans text-ink">
      <Nav />
      <section className="w-full bg-blue-25">
        <div className="page-container flex flex-col items-center gap-6 pt-nav pb-section">
          <SectionHeading
            as="h1"
            size="h1"
            align="center"
            eyebrow="404"
            title="We couldn't find that page."
            body="The link may be old or mistyped. Head back home, or use the menu above to find what you need."
            bodyClassName="max-w-[480px]"
          />
          <Link to="/" className={buttonClass()} data-reveal>
            BACK TO HOME
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default NotFound;
