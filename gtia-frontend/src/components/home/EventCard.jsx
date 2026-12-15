import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import Eyebrow from "../shared/Eyebrow";
import { asset } from "@/lib/asset";

/**
 * Event card — Paper Events / Event Card (1O-0): 400px, date badge, photo header.
 * Pass `href` when the destination is ready. Without one (or with "#"),
 * the card renders as a plain article instead of a link to nowhere.
 */
const EventCard = ({
  title,
  day,
  month,
  category,
  description,
  location,
  image,
  href,
  className,
  ...props
}) => {
  // An uploaded photo can be taken down while the page is open or cached.
  const [failedImage, setFailedImage] = useState(null);
  const isLink = Boolean(href) && href !== "#";
  const Wrapper = isLink ? Link : "article";

  return (
    <Wrapper
      {...(isLink ? { to: href } : {})}
      {...props}
      className={cn(
        "flex w-[min(400px,100%)] shrink-0 flex-col overflow-hidden rounded-card border border-line bg-white no-underline",
        isLink && "group hover-lift",
        className
      )}
    >
      <div className="relative flex h-[210px] shrink-0 items-start overflow-hidden bg-blue-100 p-[18px]">
        {image && image !== failedImage && (
          <img
            src={asset(image)}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setFailedImage(image)}
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="relative z-10 flex flex-col items-center rounded-chip bg-white px-3.5 py-2">
          <span className="text-h3 font-bold leading-[22px] text-ink">
            {day}
          </span>
          <span className="text-caption font-semibold leading-[14px] tracking-label text-ink-soft">
            {month}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <Eyebrow variant="card" className="text-caption">
          {category}
        </Eyebrow>
        <h3 className="m-0 text-h3 font-bold text-ink">{title}</h3>
        <p className="m-0 text-copy text-ink-soft">
          {description}
        </p>
        <div className="flex items-center gap-2 pt-1.5">
          <MapPin className="size-4 shrink-0 text-meta" strokeWidth={1.6} aria-hidden="true" />
          <span className="text-label font-medium text-meta">
            {location}
          </span>
        </div>
      </div>
    </Wrapper>
  );
};

export default EventCard;
