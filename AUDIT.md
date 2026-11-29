# GTIA website audit

Audited on 2026-11-25 against the working tree on `thomas.chin/homepage-revamp` (including uncommitted work). Read only: nothing was changed while writing this.

How it was checked: `vite build`, the Vite dev server, and a browser pass over every route at 1440px, 768px and 375px. For each page I checked console output, every `<img>` and CSS background image, horizontal overflow, link targets, and anchor ids. External links were checked with `curl`. The production build was also served with `vite preview` to catch paths that only work in dev.

## 1. Stack and structure

| Piece | What it is |
| --- | --- |
| Build | Vite 8 + `@vitejs/plugin-react`, output to `gtia-frontend/build/` |
| UI | React 19, React Router 7 (`createBrowserRouter`, lazy-loaded pages) |
| Styling | Tailwind 4 (`@tailwindcss/vite`, tokens in `src/styles/tailwind.css`), plus Bootstrap 5 SCSS kept in a lower cascade layer (`src/styles/global.scss`) |
| Other libs | keen-slider (carousels), lucide-react (icons), KokonutUI card-flip (committee postcards), motion (only used by an unused component) |
| Tests | Testing-library packages are installed, but there are no tests and no `test` script |
| Repo root | `README.md` (two lines), `gtia-frontend/` (the app), `.codex/`, `.cursor/`, `.vscode/` |

Routes (`src/router.jsx`):

| Path | Page | Sections |
| --- | --- | --- |
| `/` | `pages/Home.jsx` | Nav, Hero, Mission, UpcomingEvents, Questions, Testimonials, Alumni, Footer |
| `/about` | `pages/About.jsx` | WhoWeAre, Mission, ExecutiveBoard, Committees |
| `/events` | `pages/Events.jsx` | EventIntro + three EventCarousels (annual, workshop, internal) |
| `/resources` | `pages/Resources.jsx` | ResourcesHero, Career, Community, Mentorship, Join, Help |
| `/resources/career` | `pages/CareerResources.jsx` | CareerExtensionHero, CareerOfficialDoors, CareerPractice |
| `/v2` | redirect to `/` | |
| `/join` | redirect to `/resources#join` | |

Content lives in small data files next to the components (`eventsData.js`, `testimonialsData.js`, `alumniData.js`, `footerData.js`, `committeesData.js`, `missionData.js`, `resourcesData.js`). Images are served from `gtia-frontend/public/assets/images/`.

`gtia-frontend/design-mockups/` holds static HTML mockups (home, events, resources) that are not part of the app.

## 2. Build and console

- **Build passes** (`vite build`, about 2.5s). The only output is Sass deprecation warnings from Bootstrap's own SCSS (`@import`, global functions) and Bootstrap's "no color leading to 4.5:1 contrast against #dc3545" warning. None of these come from GTIA code and none break the build.
- Vite warns that `vite.config.js` uses `__dirname`, which the future native config loader won't support (`import.meta.dirname` is the replacement). Harmless today.
- **Console:** no errors or warnings on any page in dev. Only the usual Vite connect messages and the React DevTools notice.

## 3. Bugs

| # | Severity | Where | Problem |
| --- | --- | --- | --- |
| B1 | High | `/about`, Who We Are and Executive Board | `IMAGE_SRC` is `"public/assets/images/about/..."`, a relative path that includes `public/`. Dev happens to serve it, but in the production build `/public/...` falls through to `index.html`, so **both photos are broken on the deployed site**. Files: `components/about/WhoWeAre.jsx:2`, `components/about/ExecutiveBoard.jsx:2`. |
| B2 | High | `/about`, Committees | Internal, Finance, Marketing and Outreach postcards point at `/assets/images/about/committees/*.png`, a folder that does not exist, so **four of five postcard fronts are broken images**. The data also defines `imageSrc` twice per committee (an empty one, then the broken one), so the existing "no image" fallback never runs. File: `components/about/committeesData.js`. |
| B3 | High | All pages | **Navigating between pages keeps the old scroll position.** Clicking a footer link such as "Career" from the bottom of `/resources` opens `/resources/career` already scrolled about 1800px down. The router has no scroll restoration. |
| B4 | Medium | Any unknown URL | There is no catch-all route, so a mistyped URL shows React Router's developer error screen ("Unexpected Application Error! 404 Not Found") instead of a page with the site's nav. |
| B5 | Medium | `/resources/career`, "Career Center" row | `https://career.gatech.edu/international-students-cpt-opt/` returns **404**. The Career Center's international students page is now `https://career.gatech.edu/register-internships/international-students/`. |
| B6 | Medium | Home + Events, all event cards | Every card is a link with `href: "#"`, so cards look and act clickable but go nowhere (screen readers announce them as links too). |
| B7 | Medium | Home, Upcoming Events | Third card is titled "Resume Workshop" but has the Cultural Potluck description, the INTERNAL category, and the potluck's date and place. It's a copy-paste mix-up with the potluck entry in `components/events/eventsData.js`. The second card's month is also `"MARCH"` where every other card uses three letters (`"MAR"`). |
| B8 | Low | `/about`, Committees on touch screens | The postcard flips on hover and toggles on click. On a phone, a tap fires both, so the card flips but a second tap can't flip it back (the hover state never clears without a real mouse leaving). The hint text also says "Hover a card", which doesn't apply on touch. |
| B9 | Low | Installed app / home-screen icon | `index.html` sets `apple-touch-icon` to `/logo192.png`, and `manifest.json` uses `logo192.png` / `logo512.png`. Both are the **default React logo**, and the manifest is still named "React App" / "Create React App Sample". |
| B10 | Low | Mobile menu | Tapping the GTIA logo while the menu is open on the home page leaves the menu open (the logo link doesn't close it). |

## 4. Unfinished pieces and placeholder text

| # | Where | What's unfinished |
| --- | --- | --- |
| U1 | Home, Testimonials (`testimonialsData.js`) | Slide 2 is **lorem ipsum** attributed to "Nemo", slide 3 is filler attributed to "Momo", and both use the Finding Nemo image (`nemo.png`) as an avatar. Slide 1 ("Melodie N.") is the design-mock copy, so it may not be a real quote either. |
| U2 | Footer, CONNECT column (`footerData.js`) | Instagram, Discord and LinkedIn all link to `#`. Real URLs needed. |
| U3 | Contact email | The footer's "Talk to us" uses `gtia@gatech.edu`, while the home "Ask us anything" button and every Resources mailto use `info@gtiambassadors.com`. One of them is probably wrong. |
| U4 | Resources, Join | Step 01 says "A short form about who you are", but the JOIN US button is just a `mailto:` with subject "Join GTIA". Needs the real application form link, or the copy needs to change. |
| U5 | Resources, Community | "Read the Atlanta guide" opens an email asking for recommendations. There is no guide. |
| U6 | Resources, Career | The "Career workshops" door and the "CareerBuzz" door point at the same URL. |
| U7 | Footer | "FAQ" links to `/resources#help`, which is the "Ask an ambassador" box, not an FAQ. |
| U8 | Events data (home + `/events`) | All dates, places and descriptions are design-mock placeholders (the file header says so). Night Market (8 Nov) is shown under "Upcoming Events" although that date has passed. Most events have no photo. |
| U9 | Home, Alumni | Apple has no logo file, so it renders as a text wordmark next to image logos. |
| U10 | Home, Hero | Code comment says the globe (`home/globe1.png`) is a placeholder. There are new uncommitted candidates (`home/globe.jpeg`, `home/Gemini_Generated_Image_...jpeg`). |
| U11 | Dead code (not imported anywhere) | `src/components/Footer.jsx` (old Bootstrap footer), `src/components/home-v2/` (its `Footer.jsx` imports a `./footerData` that doesn't exist, so it would break if ever imported), `src/components/kokonutui/particle-button.jsx`, `src/components/ui/button.jsx` (only used by particle-button), `src/utils.jsx`, `src/logo.svg`, `src/pages/nemo.png`. The Bootstrap Icons CDN stylesheet in `global.scss` is only used by the dead `Footer.jsx`. |
| U12 | `README.md` | Two lines: no setup, run or deploy instructions. |

## 5. Missing, broken or heavy images

| Page | Image | Status |
| --- | --- | --- |
| `/about` Who We Are | `about/about-us.JPG` | **Broken in production** (B1). File exists. |
| `/about` Executive Board | `about/exec-board.PNG` | **Broken in production** (B1). File exists. |
| `/about` Committees | Internal, Finance, Marketing, Outreach postcard fronts | **Missing** (B2). Only External Affairs has finished postcard art. |
| `/about` Committees | Stamps for Internal, Finance, Marketing, Outreach | Missing. They fall back to a plain gold square. Only External Affairs has a stamp. |
| Home + `/events` | Lantern Walk, Welcome Picnic, Visa 101, Résumé Workshop, Photo Walk, Game Night, Fall Retreat, Cultural Potluck | No photo. Cards show a plain blue header. |
| Home Testimonials | Avatars | Placeholder (Finding Nemo image) or a gold gradient circle. |
| Home Alumni | Apple logo | Missing (text fallback). |

Every other referenced image loads, and every referenced path matches the file's exact case (this matters on Linux hosts).

**Heavy files.** `public/` is 119 MB and gets copied into `build/` as-is. The worst are `about/internal-1.png` (14 MB, unused), `about/internal-2.png` (13 MB, unused), `about/exec-board.PNG` (10 MB), `about/outreach-1.png` (9.6 MB, unused), `homepage/night-market.png` (8.8 MB), `homepage/gtia-family.jpg` (8.5 MB, unused), `about/external-2.jpg` (7.5 MB, unused), `homepage/culture-fest.png` (6.2 MB) and `about/alumni.png` (5.6 MB, unused). Photos shown at 400–620px wide are 3,000–4,900px originals. Resizing and compressing them would speed up the site a lot, but I've left that for a later pass because it changes the assets.

## 6. Responsive check

No page has horizontal overflow at 375px, 768px or 1440px, and nothing is cut off. Observations for the later design sessions (not bugs, so not fixed here):

- **Home hero, mobile:** the globe sits mostly behind the floating nav in the top-right corner, so at 375px it's barely visible.
- **Footer, mobile:** the four link columns are fixed at 130px and stack in a single narrow column, which leaves most of the width empty and makes the footer very long.
- **Events, mobile:** the carousels show one card at a time with arrows. This works, but there's no swipe hint or dot indicator.
- **About Committees, mobile:** postcards stack one per row at 311px wide. The back face has a fixed 100px address column, which leaves little room for the description text at that width.
- **Lazy routes:** each page is lazy-loaded with `fallback={null}`, so there's a brief blank screen on first visit to a page.

## 7. Status after the fix pass

Fixed on branch `claude/project-thread-v9zuux` (one commit each): B1, B2 (labeled placeholders), B3, B4, B5, B6, B7, B8, B9, B10, U1 (filler slides removed, template left in `testimonialsData.js`), and U5 (link relabeled).

Still open, because each needs a decision or content from Thomas: U2 social URLs, U3 which contact email is right, U4 application form link, U6 and U7 link targets, U8 real event details and dates, U9–U10 and the photos in IMAGES_NEEDED.md, U11 dead code (left in place in case it's being kept for reference), U12 README, the image-size problem in section 5, and the responsive notes in section 6.
