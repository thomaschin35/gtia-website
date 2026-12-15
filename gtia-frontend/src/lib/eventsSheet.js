import { parseCsv } from "./csv";

// Reads the Sheet's Public tab into the event model described in events.js.
// The names on the left are the ones officers see, from gtia-events-form/Setup.gs.

const CATEGORIES = {
  "Annual event": "annual",
  Workshop: "workshop",
  Internal: "internal",
};

const PHOTOS = {
  "Night Market": "/assets/images/home/in-their-words/night-market.jpg",
  "Culture Fest": "/assets/images/home/in-their-words/culture-fest.jpg",
  "Rooftop group": "/assets/images/home/in-their-words/rooftop.jpg",
};

const COLUMNS = ["title", "category", "start", "end", "location", "description", "photo", "link"];

// An approved upload arrives as "drive:<file id>": the public, metadata-free
// copy that Setup.gs made. The id is checked so a cell can't become another URL.
const UPLOAD = /^drive:([A-Za-z0-9_-]{20,100})$/;

function photoUrl(value) {
  const upload = UPLOAD.exec(value);
  // w800 is twice the card's width, for sharp screens.
  return upload ? `https://lh3.googleusercontent.com/d/${upload[1]}=w800` : PHOTOS[value];
}

// Only plain days. A date like 3/15/2027 would be read in the visitor's time
// zone and show as the 14th in Seoul.
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const FORMULA_ERROR = /^#(REF!|VALUE!|ERROR!|NAME\?|N\/A|DIV\/0!|NUM!)$/;
const TIMEOUT_MS = 10000;

// Links come from a public form, so nothing but web addresses gets through.
const webAddress = (value) => (/^https?:\/\/[^\s]+$/i.test(value) ? value : undefined);

/**
 * Events from the CSV. Throws when the CSV isn't a working Public tab, so a
 * broken Sheet shows an error instead of "no events".
 */
export function eventsFromCsv(text) {
  const [header = [], ...rows] = parseCsv(text.replace(/^﻿/, ""));
  if (COLUMNS.some((name, i) => header[i]?.trim() !== name)) {
    throw new Error("This is not the Public tab of the events Sheet");
  }
  if (rows[0]?.some((cell) => FORMULA_ERROR.test(cell.trim()))) {
    throw new Error("The Public tab's formulas are broken");
  }

  return rows.flatMap((cells, i) => {
    const row = Object.fromEntries(COLUMNS.map((name, c) => [name, cells[c]?.trim() ?? ""]));
    if (!row.title) return [];
    if (!DAY.test(row.start) || (row.end && !DAY.test(row.end))) {
      console.warn(`Skipping event "${row.title}": dates must look like 2027-03-15`);
      return [];
    }
    return [
      {
        id: `${row.start}-${row.title}-${i}`,
        title: row.title,
        category: CATEGORIES[row.category],
        start: row.start,
        end: row.end,
        location: row.location,
        description: row.description,
        image: photoUrl(row.photo),
        link: webAddress(row.link),
      },
    ];
  });
}

export async function fetchSheetEvents(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`The events Sheet answered ${response.status}`);
    return eventsFromCsv(await response.text());
  } finally {
    clearTimeout(timer);
  }
}
