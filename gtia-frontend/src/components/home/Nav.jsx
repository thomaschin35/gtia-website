import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { buttonClass } from "../shared/buttonClass";
import { asset } from "@/lib/asset";

const navItems = [
  { name: "ABOUT", href: "/about#who-we-are" },
  { name: "EVENTS", href: "/events" },
  { name: "RESOURCES", href: "/resources" },
];

const isNavActive = (pathname, href) => {
  const itemPath = href.split("#")[0];
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
};

// The nav drops in once, on the first page load. Every page renders its own
// nav, so without this it would replay on each click.
let introPlayed = false;

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [intro] = useState(() => !introPlayed);
  const { pathname } = useLocation();

  useEffect(() => {
    introPlayed = true;
  }, []);

  return (
    // The header lets taps through to the page: the closed phone menu is hidden
    // but still takes up space, so only the bar and the menu themselves catch them.
    <header
      className={`pointer-events-none fixed inset-x-0 top-6 z-50 px-6 ${intro ? "animate-nav-in" : ""}`}
    >
      <nav className="pointer-events-auto mx-auto flex max-w-[calc(var(--container-page)-4rem)] items-center justify-between rounded-pill border border-line bg-white/90 py-3.5 pl-7 pr-5 shadow-float backdrop-blur-md">
        <Link to="/#hero" onClick={() => setOpen(false)} className="flex items-center gap-4 no-underline" aria-label="GTIA home">
          <span className="flex size-[40px] shrink-0 items-center justify-center">
            <img src={asset("/assets/images/gtia-gold-logo.png")} alt="GTIA Logo" className="w-full h-full object-contain" />
          </span>
          <span className="text-[24px] font-bold leading-[30px] tracking-[0.04em] text-ink">
            GTIA
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`relative text-ui font-semibold tracking-nav no-underline after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:content-[''] hover:after:scale-x-100 ${
                isNavActive(pathname, item.href) ? "text-gold-text" : "text-ink"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/resources#join"
            className={buttonClass({ size: "sm" })}
          >
            JOIN US
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="flex size-10 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`h-0.5 w-6 rounded-full bg-ink transition-transform ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-full bg-ink transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-full bg-ink transition-transform ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu panel. Always rendered so it can fade and slide; while
          closed it is `invisible`, which also takes it out of the tab order. */}
      <div
        className={`pointer-events-auto mx-auto mt-4 max-w-[calc(var(--container-page)-4rem)] rounded-panel border border-line bg-white/95 p-6 shadow-float backdrop-blur-md transition-[opacity,translate,visibility] md:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setOpen(false)}
              className="rounded-card px-6 py-4 text-ui font-semibold tracking-nav text-ink no-underline hover:bg-blue-25"
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/resources#join"
            onClick={() => setOpen(false)}
            className={buttonClass({ size: "sm", className: "mt-1 w-full py-4" })}
          >
            JOIN US
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Nav;
