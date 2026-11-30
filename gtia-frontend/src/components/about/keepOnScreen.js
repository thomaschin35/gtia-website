import { flushSync } from "react-dom";

// Match the closed panel height in CommitteePanel (h-22) and the space the
// floating nav takes at the top of the screen.
const CLOSED = 88;
const NAV_CLEARANCE = 112;

/**
 * For the stacked gallery. Opening a panel closes the one above it, which pulls
 * the new panel up. Usually that is fine: CSS animates it and the page never
 * moves. If it would pull the panel behind the nav, the panels above close at
 * once instead and the scroll position drops by the same amount in the same
 * frame, so the tapped panel stays where it was and opens downward.
 *
 * Never scroll to bring a panel into place, or frame by frame alongside the
 * animation: on phones that shakes the page and fights the visitor's finger.
 */
export function keepOnScreen(panel, open) {
  if (window.matchMedia("(min-width: 1024px)").matches) return open();

  const panels = [...panel.parentElement.children];
  const above = panels.slice(0, panels.indexOf(panel));
  const pull = above.reduce((sum, el) => sum + el.offsetHeight - CLOSED, 0);
  const from = panel.getBoundingClientRect().top;
  if (pull <= 0 || from - pull >= NAV_CLEARANCE) return open();

  above.forEach((el) => (el.dataset.instant = ""));
  flushSync(open);
  window.scrollBy({
    top: panel.getBoundingClientRect().top - from,
    behavior: "instant",
  });
  above.forEach((el) => delete el.dataset.instant);
}
