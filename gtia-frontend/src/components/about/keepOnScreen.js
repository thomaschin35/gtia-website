import { scrollBehavior } from "../../lib/motion";

// Match the panel heights in CommitteePanel (h-22 and h-100) and the space the
// floating nav takes at the top of the screen.
const CLOSED = 88;
const OPEN = 400;
const NAV_CLEARANCE = 112;
const DURATION_MS = 800;

let cancelPrevious = () => {};

/**
 * For the stacked gallery. Opening a panel collapses the one above it, which
 * would drag the new panel up behind the nav. This scrolls along with the
 * animation so the panel being opened stays where it can be read.
 * Call it just before the panel opens. Touching or scrolling takes over.
 */
export function keepOnScreen(panel) {
  cancelPrevious();
  if (window.matchMedia("(min-width: 1024px)").matches) return;

  const from = panel.getBoundingClientRect().top;
  const to = Math.max(
    NAV_CLEARANCE,
    Math.min(from, window.innerHeight - OPEN - 16)
  );
  const instant = scrollBehavior() === "auto"; // reduced motion: one jump
  const start = performance.now();
  let frame;

  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("wheel", stop);
  };

  const step = (now) => {
    const { top, height } = panel.getBoundingClientRect();
    const progress = instant
      ? 1
      : Math.min(1, Math.max(0, (height - CLOSED) / (OPEN - CLOSED)));
    window.scrollBy({
      top: top - (from + (to - from) * progress),
      behavior: "instant",
    });
    if (now - start < DURATION_MS) frame = requestAnimationFrame(step);
    else stop();
  };

  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("wheel", stop, { passive: true });
  frame = requestAnimationFrame(step);
  cancelPrevious = stop;
}
