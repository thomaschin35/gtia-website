import { ArrowDown, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Eyebrow from "../shared/Eyebrow";
import ResourceLink from "./ResourceLink";
import { isExternal } from "./links";
import { start } from "./resourcesData";

/**
 * Top of the Resources page: one question, the urgent phone numbers, a tile for
 * each common need and a row of official guides. Everything here should be easy
 * to find without scrolling, so keep it short.
 */
const ResourcesHero = () => {
  return (
    <section id="start" className="resources-hero w-full scroll-mt-28 bg-white">
      <div className="page-container flex flex-col gap-4 pt-30 pb-14 max-md:gap-2.5 max-md:px-4 max-md:pt-27 max-md:pb-10">
        <div className="flex w-full flex-col items-start gap-2.5 rounded-panel bg-banner px-8 py-7 max-md:gap-2 max-md:px-5 max-md:pt-4.5 max-md:pb-5 lg:px-16">
          <Eyebrow
            data-reveal
            className="max-md:text-caption max-md:tracking-label"
          >
            {start.eyebrow}
          </Eyebrow>
          <h1
            data-reveal
            className="m-0 text-balance text-h1 font-bold text-ink max-md:text-title"
          >
            {start.title}
          </h1>
        </div>

        <UrgentHelp />

        <ul
          data-reveal
          className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:gap-4 lg:grid-cols-4"
        >
          {start.needs.map((need) => (
            <li key={need.title}>
              <NeedTile {...need} />
            </li>
          ))}
        </ul>

        <p className="m-0 mt-1 text-small text-meta">{start.note}</p>

        <div className="flex flex-wrap items-center gap-2">
          <h2 className="m-0 mr-2 text-small font-semibold text-ink-soft max-md:w-full">
            {start.guidesTitle}
          </h2>
          {start.guides.map((guide) => (
            <ResourceLink
              key={guide.title}
              href={guide.href}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-pill bg-blue-25 px-4 text-small font-medium text-ink no-underline transition-colors hover:bg-blue-50"
            >
              {guide.title}
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </ResourceLink>
          ))}
        </div>
      </div>
    </section>
  );
};

function UrgentHelp() {
  const { title, contacts } = start.urgent;

  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-3 rounded-card border-[1.5px] border-gold px-7 py-3.5 max-md:grid max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-1 max-md:px-4 max-md:py-2.5">
      <h2 className="m-0 text-caption font-semibold uppercase tracking-label text-gold-text max-md:col-span-2">
        {title}
      </h2>
      {contacts.map((contact) => (
        <p
          key={contact.tel}
          className="m-0 flex flex-wrap items-baseline gap-x-2.5 max-md:flex-col"
        >
          <a
            href={`tel:${contact.tel}`}
            className="flex items-baseline gap-2.5 text-copy text-ink no-underline md:-my-2.5 md:py-2.5 max-md:min-h-11 max-md:flex-col max-md:justify-center max-md:gap-0 max-md:text-small"
          >
            {contact.name}
            <span className="text-item font-bold underline decoration-gold underline-offset-4">
              {contact.number}
            </span>
          </a>
          <span className="text-label text-meta">{contact.note}</span>
        </p>
      ))}
    </div>
  );
}

function NeedTile({ icon: Icon, title, detail, href, source, anchor, featured }) {
  const external = isExternal(href);
  const DirectionIcon = external ? ArrowUpRight : ArrowDown;

  return (
    <ResourceLink
      href={href}
      id={anchor}
      className={cn(
        "hover-lift relative flex h-full scroll-mt-28 flex-col items-start gap-1.5 rounded-card border border-line bg-white px-5.5 pt-5 pb-4.5 no-underline shadow-soft max-md:min-h-24 max-md:gap-2 max-md:px-3.5 max-md:py-3",
        featured && "border-ink bg-ink"
      )}
    >
      <span
        className={cn(
          "mb-2 flex size-10.5 shrink-0 items-center justify-center rounded-pill bg-blue-50 text-ink max-md:mb-0 max-md:size-8.5",
          featured && "bg-gold"
        )}
      >
        <Icon
          className="size-5.5 max-md:size-5"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </span>
      <h2
        className={cn(
          "m-0 text-item font-semibold text-ink max-md:text-ui",
          featured && "text-white"
        )}
      >
        {title}
      </h2>
      <span
        className={cn(
          "text-small text-ink-soft max-md:hidden",
          featured && "text-blue-100"
        )}
      >
        {detail}
      </span>
      {/* Says where the tile goes. On phones it moves to the top corner. */}
      <span
        className={cn(
          "mt-auto inline-flex items-center gap-1.5 pt-2.5 text-label font-semibold text-gold-text max-md:absolute max-md:top-3 max-md:right-2.5 max-md:gap-0.5 max-md:pt-0 max-md:text-caption",
          featured && "text-gold"
        )}
      >
        <span className="max-[359px]:sr-only">
          {external ? source : "On this page"}
        </span>
        <DirectionIcon className="size-4 shrink-0" aria-hidden="true" />
      </span>
    </ResourceLink>
  );
}

export default ResourcesHero;
