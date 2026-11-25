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
| `night` | `#252829` | The Events logo disc |
| `grey` | `#A9B1B5` | Decorative marks only; too light for text |
| `tint-*` | | Committee postcard fronts |

Bright gold on white has a contrast of about 2:1, which is hard to read at label sizes. `gold-text` is about 5.7:1. To go back to bright gold everywhere, set `--color-gold-text` to `#CBAC4D`.

## Type

Outfit throughout. Each class sets size, line height and (for headings) letter spacing, so you normally add only a weight.

| Class | Size (px) | Use |
| --- | --- | --- |
| `text-display` | 40 to 64 | Home and Resources hero headlines |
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

## Shared components (`src/components/shared/`)

- `SectionHeading`: eyebrow, heading and intro. Options: `size="h1"`, `align="center"`, `split`.
- `Eyebrow`: `section` (gold rule, for left-aligned headings), `centered` (gold text), `card` (add `onDark` on ink).
- `buttonClass()`: pill button classes for any link or button. `variant`: `primary` or `accent` (on ink). `size`: `md` or `sm`.
- `ArrowIcon`: the gold arrow.

## Adding a token

Add it to `tailwind.css`. If it is a text size, radius, shadow, spacing, tracking or container name, also add it to the lists in `src/lib/utils.js`, or `cn()` may drop classes that use it.

## Deliberate one-offs

The nav wordmark size, the postcard stamp's tiny corners, the testimonial avatar gradient, and individual column widths and card heights.
