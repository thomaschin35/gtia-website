import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { footerColumns } from "./footerData";
import { buttonClass } from "../shared/buttonClass";
import { CONTACT_EMAIL } from "../shared/contact";
import { asset } from "@/lib/asset";

/**
 * Footer — Paper Footer section (3V-0).
 * Help CTA (mailto) + four link columns + bottom bar with gold-ring mark.
 */
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-ink text-white">
      <div className="page-container flex flex-col gap-14 pt-section pb-10">
        <div className="flex flex-col items-start gap-12 lg:flex-row lg:justify-between lg:gap-20">
          <div
            data-reveal
            className="flex w-[min(420px,100%)] min-w-0 shrink-0 flex-col items-start gap-5 text-left"
          >
            <h2 className="m-0 text-h2 font-bold text-white">
              Have any questions? We're here to help.
            </h2>
            <p className="m-0 text-copy text-blue-100">
              Reach out and a member of our team will reply within a week.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={buttonClass({ variant: "accent" })}
            >
              Talk to us
              <Mail className="size-[18px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
            </a>
            <span className="select-all text-small text-blue-100">
              {CONTACT_EMAIL}
            </span>
          </div>

          <div
            data-reveal
            className="flex flex-wrap items-start gap-x-[72px] gap-y-8 pt-1.5"
          >
            {footerColumns.map((column) => (
              <div
                key={column.title}
                className="flex w-[130px] shrink-0 flex-col gap-6"
              >
                <span className="text-label font-bold tracking-label text-blue">
                  {column.title}
                </span>
                {column.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-ui text-blue-100 no-underline transition-opacity hover:opacity-70"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      to={link.href}
                      className="text-ui text-blue-100 no-underline transition-opacity hover:opacity-70"
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-blue/25 pt-7 sm:flex-row sm:items-center">
          <Link
            to="/"
            className="flex items-center gap-2.5 no-underline"
            aria-label="GTIA home"
          >
            <img src={asset("/assets/images/gtia-gold-logo.png")} alt="GTIA Logo" className="size-[32px] object-contain" />
            <span className="text-copy font-bold leading-5 tracking-button text-white">
              GTIA
            </span>
          </Link>
          <span className="text-label text-blue">
            © {year} Georgia Tech International Ambassadors
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
