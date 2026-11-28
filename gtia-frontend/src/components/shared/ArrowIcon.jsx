/** The gold arrow used on buttons and link cards. Nudges when its button or
    card (marked `group`) is hovered. `external` points it up and right, for
    links that leave the site. */
const ArrowIcon = ({ size = 18, external = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={
      external
        ? "shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        : "shrink-0 transition-transform group-hover:translate-x-1"
    }
  >
    <path
      d={external ? "M7 17 17 7M8 7h9v9" : "M5 12h14M13 6l6 6-6 6"}
      stroke="var(--color-gold)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ArrowIcon;
