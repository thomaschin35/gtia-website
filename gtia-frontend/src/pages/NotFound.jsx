import { Link } from "react-router-dom";
import { Nav, Footer } from "../components/home";

/**
 * Catch-all for unknown URLs. Reuses the existing page chrome and button
 * styles so a mistyped link still lands somewhere with navigation.
 */
const NotFound = () => {
  return (
    <div className="not-found min-h-screen bg-white font-sans text-ink">
      <Nav />
      <section className="w-full bg-blue-25">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 px-8 pt-[180px] pb-[120px] text-center md:px-16">
          <span className="font-sans text-small font-semibold leading-[18px] tracking-[0.14em] text-gt-gold">
            404
          </span>
          <h1 className="m-0 font-sans text-[40px] font-bold leading-[44px] tracking-[-0.02em] text-ink sm:text-h1 sm:leading-[52px]">
            We couldn't find that page.
          </h1>
          <p className="m-0 max-w-[480px] font-sans text-body font-normal leading-7 text-ink-soft">
            The link may be old or mistyped. Head back home, or use the menu
            above to find what you need.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-pill bg-ink px-[34px] py-[15px] font-sans text-[16px] font-semibold leading-[20px] tracking-[0.04em] text-white no-underline transition-transform hover:scale-[1.03]"
          >
            BACK TO HOME
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default NotFound;
