# GTIA design system

Every colour, size, radius and shadow is defined once, in `gtia-frontend/src/styles/tailwind.css`. Change a value there and all pages follow. Use the token names below instead of one-off values like `text-[17px]` or `rounded-[28px]`.

The site is styled with Tailwind only. Bootstrap's stylesheet was removed because its utilities silently overrode Tailwind's.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#01324B` | Headings, primary buttons, footer and dark cards |
| `ink-soft` | `#3A5A70` | Body text |
| `meta` | `#4E6270` | Small secondary text: locations, attributions |
| `gold` | `#CBAC4D` | Rules, arrows, borders, the footer button, and **text on ink only** |
| `gold-text` | `#7A6230` | **Gold text on light backgrounds** |
| `gt-gold` | `#B3A369` | Decoration only |
| `blue` | `#93D5F6` | Footer headings, banner gradient |
| `blue-100`, `blue-50`, `blue-25` | `#CEEFFF`, `#E4F6FF`, `#F1FAFF` | Tinted surfaces; `blue-25` is the alternate section background |
| `white` | `#FBFEFF` | Page and card background |
| `line` | `#DDE8EF` | Borders and dividers |
| `grey` | `#A9B1B5` | Decorative marks only; too light for text |
| `tint-*` | | Committee panels while their photos load |

Bright gold on white has a contrast of about 2:1, which is hard to read at label sizes. `gold-text` is about 5.7:1. To go back to bright gold everywhere, set `--color-gold-text` to `#CBAC4D`.

## Type

Outfit throughout. Each class sets size, line height and (for headings) letter spacing, so you normally add only a weight.

| Class | Size (px) | Use |
| --- | --- | --- |
| `text-display` | 40 to 64 | Home, Events and Resources hero headlines |
| `text-h1` | 32 to 44 | Page titles and large home and events headings |
| `text-h2` | 28 to 36 | Section headings |
| `text-title` | 28 | Large card titles |
| `text-h3` | 22 | Card titles |
| `text-item` | 17 | List rows, names |
| `text-body` | 18 | Intro paragraphs |
| `text-copy` | 16 | Card text, buttons |
| `text-ui` | 15 | Nav and text links |
| `text-small` | 14 | Eyebrows |
| `text-label` | 13 | Footer headings, fine print |
| `text-caption` | 12 | Event card category and date |

Letter spacing: `tracking-button`, `tracking-nav`, `tracking-label` (card labels), `tracking-eyebrow` (section eyebrows).

## Shape, depth and layout

| Token | Value | Use |
| --- | --- | --- |
| `rounded-chip` | 8px | Date badge |
| `rounded-card` | 16px | Cards and rows |
| `rounded-panel` | 28px | Large cards, photos, banners |
| `rounded-pill` | full | Buttons and nav |
| `shadow-soft` / `card` / `lift` / `float` | | Quiet resting / raised resting / hover / floating nav |
| `page-container` | max 1440px, 32px or 64px gutter | The column inside every section |
| `py-section` | 72 to 96px | Section top and bottom padding |
| `pt-nav` | 150px | Top of a page's first section, clearing the nav |
| `bg-wash` / `bg-panel` / `bg-banner` | | Hero fade / soft panel / strong banner gradient |
| `bg-spotlight` | | Soft light behind the logo on the navy Events header, used with `bg-ink` |

## Shared components (`src/components/shared/`)

- `SectionHeading`: eyebrow, heading and intro. Options: `subtitle` (one line under the heading), `size="h1"`, `align="center"`, `split`.
- `Eyebrow`: `section` (gold rule, for left-aligned headings), `centered` (gold text), `card` (add `onDark` on ink).
- `buttonClass()`: pill button classes for any link or button. `variant`: `primary` or `secondary` (on light), `accent` or `outline` (on ink). `size`: `md` or `sm`.
- `ArrowIcon`: the gold arrow. Add `external` for links that leave the site.
- `contact.js`: the contact email and reply time. Use these instead of typing the address.

## Motion

Animation is subtle and never blocks reading: things fade up a little as they scroll into view, cards rise on hover, and buttons nudge their arrow. The curve (`ease-smooth`) and the default 250ms transition are set once in `tailwind.css`, so every hover and focus change already uses them.

| Tool | Use |
| --- | --- |
| `data-reveal` | Add to any element to fade it up the first time it scrolls into view. `data-reveal="scale"` for photos. Things that appear together are staggered automatically. |
| `hover-lift` | For a card that is a link: rises 4px and picks up `shadow-lift` on hover. |
| `group` | Put on a button or link card so its `ArrowIcon` nudges right on hover. `buttonClass()` already does this. |
| `animate-nav-in` | The nav drops in once, on the first page load. |

`SectionHeading` and `Eyebrow` reveal themselves (the gold rule draws in), so section titles need nothing extra. The reveal script is `src/lib/motion.js`.

- Reveal the whole carousel, never the slides inside it. Slides off screen would stay blank until the slider moves.
- Reduced motion: when the visitor's device asks for it, everything shows immediately, CSS transitions and animations are skipped, `hover-lift` no longer moves, and hash links jump instead of scrolling (use `scrollBehavior()` from `src/lib/motion.js` instead of `behavior: "smooth"`).
- To change the speed or distance, edit the `reveal-up` and `reveal-scale` keyframes and the `[data-reveal]` rules in `tailwind.css`. `STAGGER_MS` in `motion.js` sets the gap between staggered items.
- The globe on the home hero carries `data-reveal="scale"`. Keep it on the wrapper if the globe is replaced.
- The painted logo on the Events header is a looping GIF (`home/logo.gif`). For reduced motion it swaps to the finished frame, `home/logo-still.png`. If the artwork changes, replace both.

### The home globe

`src/components/home/Globe.jsx` is an interactive 3D globe: dots for land, gold arcs from Atlanta, and a disc painted from the brand tokens (`ink`, `gold`, `blue-*`). It turns slowly, and a visitor can drag it (on a phone, swipe sideways; vertical swipes still scroll the page). It pauses when scrolled out of view or the tab is hidden, and for reduced motion it stays still and only moves when dragged. It is a plain 2D canvas, so there is no 3D library and it adds about 8 KB gzipped.

- Ambassadors: `globeData.js` (`AMBASSADORS`). Each one gets a gold arc from Atlanta and a colourful "hello" pinned to their home city that turns with the globe. Clicking a greeting turns their city to the front, holds the globe there and opens a card with their photo, hello and a short intro (close with ×, Esc or by dragging). The globe stops turning while a greeting is hovered or focused, so it is easy to click. Names, intros and photos are placeholders until real ones are added.
- Land shape: `globeLand.js` holds a compressed world map. You should not need to touch it.
- Look: colours come from the tokens, so changing them in `tailwind.css` recolours the globe. Spin speed, start view and dot counts are the constants at the top of `Globe.jsx`.
- Layout: from `xl` (1280px) the globe is pinned to the right of the headline; below that it sits under the copy so it never covers the text and can be dragged.

## Adding a token

Add it to `tailwind.css`. If it is a text size, radius, shadow, spacing, tracking or container name, also add it to the lists in `src/lib/utils.js`, or `cn()` may drop classes that use it.

## Deliberate one-offs

The nav wordmark size, the testimonial avatar gradient, and individual column widths and card heights.
