/** The gold arrow used on buttons and link cards. Nudges right when its
    button or card (marked `group`) is hovered. */
const ArrowIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0 transition-transform group-hover:translate-x-1"
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="var(--color-gold)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ArrowIcon;
