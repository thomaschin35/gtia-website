import { useState } from "react";
import CardFlip from "@/components/kokonutui/card-flip";
import ImagePlaceholder from "@/components/ImagePlaceholder";

// Faint ink line under each row of text on the back of the card.
const RULE = "color-mix(in srgb, var(--color-ink) 15%, transparent)";

const Stamp = ({ committee }) => (
  <div className="relative size-[72px] shrink-0 rounded-[3px] sm:size-[100px]">
    <div className="relative h-full w-full overflow-hidden rounded-[1px] border border-dashed border-white/80">
      {committee.stampSrc ? (
        <img
          src={committee.stampSrc}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          style={{ objectPosition: committee.stampFocus ?? "center" }}
        />
      ) : (
        // fallback keeps the old plain-gold look for committees without art yet
        <div className="size-full bg-gold/70" />
      )}
    </div>
  </div>
);

const PostcardFront = ({ committee }) => (
  <div
    className="relative h-full w-full overflow-hidden rounded-card shadow-card"
    style={{ backgroundColor: committee.tint }}
  >
    {committee.imageSrc ? (
      <img
        src={committee.imageSrc}
        alt=""
        className="absolute inset-0 size-full"
      />
    ) : (
      <div className="absolute inset-0">
        <ImagePlaceholder
          label={`${committee.title} postcard`}
          className="rounded-card"
        />
      </div>
    )}
  </div>
);

const PostcardBack = ({ committee }) => (
  <div className="relative flex h-full w-full rounded-card border border-dashed border-gold bg-white p-5 shadow-card">
    {/* message side: ruled lines, no photo */}
    <div className="flex min-w-0 flex-[1.4] flex-col gap-2 pr-5">
      <h3 className="m-0 text-item font-bold text-ink sm:text-h3">
        {committee.title}
      </h3>
      <p
        className="m-0 flex-1 overflow-hidden text-label text-ink-soft"
        style={{
          lineHeight: "24px",
          backgroundImage: `repeating-linear-gradient(transparent, transparent 22px, ${RULE} 22px, ${RULE} 23px)`,
        }}
      >
        {committee.description}
      </p>
    </div>

    {/* divider */}
    <div className="w-px shrink-0 bg-gold/40" aria-hidden="true" />

    {/* address side */}
    <div className="flex w-[72px] shrink-0 flex-col items-end pl-4 sm:w-[100px]" aria-hidden="true">
      <Stamp committee={committee} />
      {/* faux postmark, overlapping the stamp corner */}
      <div className="mt-9 flex w-full flex-col gap-2.5">
        <div className="h-px w-full bg-ink/15" />
        <div className="h-px w-full bg-ink/15" />
        <div className="h-px w-[70%] bg-ink/15" />
      </div>
    </div>
  </div>
);

// Touch screens fire mouseenter on tap but never mouseleave, which left
// cards stuck flipped. Only use hover-to-flip where a real hover exists.
const canHover =
  typeof window !== "undefined" &&
  window.matchMedia?.("(hover: hover)").matches;

/**
 * Committee postcard — KokonutUI 3D flip shell with Paper front/back faces.
 * Hover, click, and keyboard (Enter/Space) all flip the card.
 */
const CommitteePostcard = ({ committee }) => {
  const [hovered, setHovered] = useState(false);
  const [locked, setLocked] = useState(false);
  const isFlipped = hovered || locked;

  const toggle = () => setLocked((value) => !value);

  const onKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <CardFlip
      data-reveal
      isFlipped={isFlipped}
      onMouseEnter={canHover ? () => setHovered(true) : undefined}
      onMouseLeave={canHover ? () => setHovered(false) : undefined}
      onClick={toggle}
      onKeyDown={onKeyDown}
      ariaLabel={`${committee.title} postcard. ${
        isFlipped ? "Showing description" : "Flip to read the description"
      }`}
      ariaPressed={isFlipped}
      className="h-[260px] w-full max-w-[420px] flex-none select-none lg:w-auto lg:min-w-0 lg:flex-1"
      front={<PostcardFront committee={committee} />}
      back={<PostcardBack committee={committee} />}
    />
  );
};

export default CommitteePostcard;
