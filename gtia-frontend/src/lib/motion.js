/**
 * Motion helpers. The animation styles themselves live in
 * src/styles/tailwind.css (see "Motion"); this file only drives them.
 */

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Value for `scrollIntoView({ behavior })` that honours "reduce motion". */
export const scrollBehavior = () => (reducedMotion() ? "auto" : "smooth");

/*
 * Scroll reveal
 * -------------
 * Put `data-reveal` on any element and it fades up the first time it scrolls
 * into view. Use `data-reveal="scale"` for photos (fade and grow slightly).
 *
 * Things that appear together, like a row of cards or a hero's heading and
 * paragraph, are staggered automatically in page order. Things that appear on
 * their own, like cards stacked on a phone, are not delayed.
 *
 * Don't put it on slides inside a carousel (they are off screen until the
 * slider moves). Reveal the carousel instead.
 */
const STAGGER_MS = 90;
const MAX_DELAY_MS = 450;
const PENDING = "[data-reveal]:not([data-revealed])";

const show = (el) => el.setAttribute("data-revealed", "");

export function initReveal() {
  if (typeof window === "undefined" || window.__revealStarted) return;
  window.__revealStarted = true;

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            let order = 0;
            for (const entry of entries) {
              const el = entry.target;
              // Already scrolled past (a hash link, or a restored scroll
              // position): reveal it out of sight so it isn't left blank.
              const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
              if (!entry.isIntersecting && !passed) continue;

              if (entry.isIntersecting) {
                el.style.setProperty(
                  "--reveal-delay",
                  `${Math.min(order++ * STAGGER_MS, MAX_DELAY_MS)}ms`
                );
              }
              show(el);
              observer.unobserve(el);
            }
          },
          // Wait until an element is a little way into the screen.
          { rootMargin: "0px 0px -40px 0px" }
        )
      : null;

  const watch = (el) => (observer ? observer.observe(el) : show(el));

  const scan = (node) => {
    if (node.nodeType !== 1) return;
    if (node.matches(PENDING)) watch(node);
    node.querySelectorAll(PENDING).forEach(watch);
  };

  // React adds and swaps elements as pages load, so keep looking.
  new MutationObserver((records) => {
    for (const record of records) record.addedNodes.forEach(scan);
  }).observe(document.documentElement, { childList: true, subtree: true });

  scan(document.documentElement);
}
