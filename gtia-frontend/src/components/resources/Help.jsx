import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import ArrowIcon from "../shared/ArrowIcon";
import Eyebrow from "../shared/Eyebrow";
import { buttonClass } from "../shared/buttonClass";
import { CONTACT_EMAIL, REPLY_TIME } from "../shared/contact";
import ResourceLink from "./ResourceLink";
import { help } from "./resourcesData";

/**
 * Help — "Ask an ambassador", with the email address in plain sight so it works
 * without an email app.
 */
const Help = () => {
  return (
    <section id="help" className="help w-full scroll-mt-28 bg-white">
      <div className="page-container py-section">
        <div
          data-reveal
          className="flex w-full flex-col gap-8 rounded-panel bg-panel px-5 py-8 md:px-16 md:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
        >
          <div className="flex w-full max-w-[560px] flex-col gap-4 text-left">
            <Eyebrow variant="card">{help.ask.overline}</Eyebrow>
            <h2 className="m-0 text-h2 font-bold text-ink">{help.ask.title}</h2>
            <p className="m-0 text-body text-ink-soft">{help.ask.body}</p>
          </div>
          <ContactActions />
        </div>
      </div>
    </section>
  );
};

/** The address with a copy button, the email button and the reply time. */
function ContactActions() {
  const [copied, setCopied] = useState(false);
  const address = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // No clipboard access: select the address so it can be copied by hand.
      window.getSelection().selectAllChildren(address.current);
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const Icon = copied ? Check : Copy;
  const [user, domain] = CONTACT_EMAIL.split("@");

  return (
    <div className="flex w-full flex-col gap-3.5 md:w-[360px] md:shrink-0">
      <div className="flex items-center justify-between gap-2 rounded-pill bg-white py-2 pr-2 pl-4 md:gap-4 md:pl-6">
        <span
          ref={address}
          className="min-w-0 select-all break-words text-small font-semibold text-ink md:text-item"
        >
          {/* On the narrowest phones the address wraps after the @. */}
          {user}@<wbr />
          {domain}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy email address"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-pill border border-line text-small font-semibold text-ink transition-colors hover:bg-blue-25 md:px-4"
        >
          <Icon className="size-4" aria-hidden="true" />
          <span className="max-md:hidden">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <ResourceLink
        href={help.ask.href}
        className={buttonClass({ className: "w-full" })}
      >
        {help.ask.cta}
        <ArrowIcon />
      </ResourceLink>
      <p className="m-0 text-center text-small text-ink-soft">{REPLY_TIME}</p>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}

export default Help;
