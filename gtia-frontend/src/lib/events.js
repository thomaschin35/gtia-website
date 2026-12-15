import localEvents from "@/data/events.json";
import { EVENTS_SHEET_URL } from "@/data/eventsSource";
import { fetchSheetEvents } from "./eventsSheet";

/**
 * Every event on the site comes through here. Components get the store from
 * `useEvents()` and pass it to `getEvents()` to sort and filter it. The store
 * is the club's Google Sheet, or events.json while no Sheet is connected (see
 * src/data/eventsSource.js).
 *
 * Fields of an event, from either store:
 *   id           Unique and permanent, e.g. "night-market-2026". Add the year.
 *   title        Card title.
 *   category     "annual", "workshop" or "internal". Picks the carousel.
 *   start        "2026-11-08" (a date alone is fine until the time is known)
 *                or "2026-11-08T17:00:00-05:00". Atlanta time is assumed for
 *                a date alone.
 *   end          Optional, same format. Set it for multi-day events.
 *   location     Where it is.
 *   description  One or two sentences.
 *   image        Optional photo path. Blank shows the plain blue card header.
 *   link         Optional URL. Blank renders a plain card instead of a link.
 */

// Event days are Atlanta days, so a student reading from abroad sees the
// same date as someone on campus.
const TIME_ZONE = "America/New_York";

const CATEGORY_LABELS = {
  annual: "ANNUAL EVENT",
  workshop: "WORKSHOP",
  internal: "INTERNAL",
};

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

const parts = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/**
 * The Atlanta calendar day and clock time of a date string or Date, as
 * { date: "2026-11-08", time: "17:00" }. `time` is "" for a date alone.
 * Returns null when the value is not a real date.
 */
function atlanta(value) {
  if (typeof value === "string" && DATE_ONLY.test(value)) {
    const valid = !Number.isNaN(Date.parse(`${value}T12:00:00Z`));
    return valid ? { date: value, time: "" } : null;
  }
  const instant = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(instant.getTime())) return null;
  const p = Object.fromEntries(
    parts.formatToParts(instant).map(({ type, value: v }) => [type, v])
  );
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

function normalize(event) {
  const start = atlanta(event.start);
  const end = event.end ? atlanta(event.end) : start;
  const problem =
    (!event.id && "missing id") ||
    (!event.title && "missing title") ||
    (!CATEGORY_LABELS[event.category] && `unknown category "${event.category}"`) ||
    (!start && `bad start "${event.start}"`) ||
    (!end && `bad end "${event.end}"`);
  if (problem) {
    console.warn(`Skipping event ${event.id ?? "(no id)"}: ${problem}`);
    return null;
  }
  return { event, start, end };
}

let loaded = EVENTS_SHEET_URL ? null : localEvents;
let request = null;

/** The store if it is already here, otherwise null. */
export const loadedEvents = () => loaded;

/** Fetches the Sheet once per page load, and again only after a failure. */
export function loadEvents() {
  if (loaded) return Promise.resolve(loaded);
  request ??= fetchSheetEvents(EVENTS_SHEET_URL)
    .then((events) => (loaded = events))
    .finally(() => {
      request = null;
    });
  return request;
}

const sortKey = ({ start }) => `${start.date} ${start.time || "00:00"}`;

/** What EventCard expects: day and month are derived from `start`. */
function toCard({ event, start }) {
  return {
    id: event.id,
    title: event.title,
    day: start.date.slice(8, 10),
    month: MONTHS[Number(start.date.slice(5, 7)) - 1],
    category: CATEGORY_LABELS[event.category],
    description: event.description,
    location: event.location,
    image: event.image,
    href: event.link,
  };
}

/**
 * Events as card props. Upcoming events come first, soonest first, then past
 * events, most recent first. An event counts as upcoming until the end of its
 * last day in Atlanta.
 *
 * @param {object[]} events             The store, from useEvents().
 * @param {object}  [options]
 * @param {string}  [options.category]      "annual", "workshop" or "internal".
 * @param {boolean} [options.upcomingOnly]  Leave out events that have passed.
 * @param {number}  [options.limit]         Keep only the first N.
 * @param {Date}    [options.now]           For testing; defaults to now.
 */
export function getEvents(
  events,
  { category, upcomingOnly = false, limit, now = new Date() } = {}
) {
  const today = atlanta(now).date;
  const rows = events
    .filter((event) => !category || event.category === category)
    .map(normalize)
    .filter(Boolean);

  const upcoming = rows
    .filter((row) => row.end.date >= today)
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const past = upcomingOnly
    ? []
    : rows
        .filter((row) => row.end.date < today)
        .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

  const ordered = [...upcoming, ...past].map(toCard);
  return limit ? ordered.slice(0, limit) : ordered;
}
