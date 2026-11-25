# Images needed

Photos and art the site is waiting on. Drop each file at the path given (under `gtia-frontend/public/`), then set the matching field in the data file listed. Paths are case-sensitive on most hosts, so match the case exactly.

Please export photos at no more than about 2000px on the long side (JPG, under 500 KB if you can). Several current photos are 3,000–5,000px and 5–14 MB, which makes the site slow. See AUDIT.md section 5.

## Must have: currently a labeled placeholder on the site

| Page / section | What's needed | Put it at | Then set |
| --- | --- | --- | --- |
| About, Committees | **Internal Affairs postcard front**, landscape, about 3:2, styled like the External Affairs one (`about/external-affairs.png`) | `assets/images/about/internal-affairs.png` | `imageSrc` in `src/components/about/committeesData.js` |
| About, Committees | **Finance postcard front** | `assets/images/about/finance.png` | same |
| About, Committees | **Marketing postcard front** | `assets/images/about/marketing.png` | same |
| About, Committees | **Outreach postcard front** | `assets/images/about/outreach.png` | same |

There are already raw committee photos in `assets/images/about/` (`internal-1.png`, `internal-2.png`, `finance-1.jpg`, `marketing-1.jpg`, `marketing-2.jpeg`, `outreach-1.png`) that could be turned into these postcards.

## Nice to have: section works now, but uses a fallback

| Page / section | What's needed | Put it at | Then set |
| --- | --- | --- | --- |
| About, Committees (back of card) | Stamps for Internal, Finance, Marketing, Outreach, square, like `about/external-affairs-stamp.PNG`. They show a plain gold square today. | `assets/images/about/<committee>-stamp.png` | `stampSrc` in `committeesData.js` |
| Home + Events, event cards | One photo per event: Lantern Walk, Welcome Picnic, Visa 101, Résumé Workshop, Photo Walk, Game Night, Fall Retreat, Cultural Potluck. Landscape, shown about 400×210. They show a plain blue header today. | `assets/images/events/<event-id>.jpg` | `image` in `src/components/events/eventsData.js` (and `src/components/home/eventsData.js` for the homepage cards) |
| Home, Testimonials | Headshots for each real testimonial, square, at least 112px. A gold circle shows without one. | `assets/images/testimonials/<name>.jpg` | `avatar` in `src/components/home/testimonialsData.js` |
| Home, Alumni | Apple logo (transparent PNG or SVG). It's a text wordmark today. | `assets/images/apple.png` | `logo` in `src/components/home/alumniData.js` |
| Home, Hero | Final globe art. `home/globe1.png` is marked as a placeholder in the code; there are new candidates in `home/` (`globe.jpeg`, `Gemini_Generated_Image_...jpeg`). | `assets/images/home/` | `GLOBE_SRC` in `src/components/home/Hero.jsx` |

## Already fixed, nothing needed

- About, Who We Are (`about/about-us.JPG`) and Executive Board (`about/exec-board.PNG`): the files were there, but the code used a path that broke in production builds. The path is fixed now.
