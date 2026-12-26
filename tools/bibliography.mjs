// Draws the years of the works in bibliografia.html: node tools/bibliography.mjs
// At the top of the page each part has a strip, on which every work of the list below is a mark at its year. The list is
// the only source: this program reads the attributes data-year and data-kind and writes the strips again.
import { readFileSync, writeFileSync } from 'node:fs';

const PAGE = new URL('../site/bibliografia.html', import.meta.url);
export const FIRST = 1900;
export const LAST = 2030;
const YEAR = 4; // units of the drawing for a year
const MARGIN = 10;
const HEIGHT = 26;
export const WIDTH = (LAST - FIRST) * YEAR + 2 * MARGIN;
export const place = year => MARGIN + (year - FIRST) * YEAR;

// A source is a disc, a study a rhombus, a textbook a square: the shape says what the colour says.
const SHAPES = {
  fonte: (x, y) => `<circle class="fonte" cx="${x}" cy="${y}" r="4"/>`,
  studio: (x, y) => `<path class="studio" d="M${x} ${y - 5}l5 5l-5 5l-5-5z"/>`,
  manuale: (x, y) => `<path class="manuale" d="M${x - 4} ${y - 4}h8v8h-8z"/>`,
};

/** The works of each part, as {year, kind}, in the order of the page. */
export const works = html =>
  Object.fromEntries(
    [...html.matchAll(/<section class="works" id="([^"]+)">([\s\S]*?)<\/section>/g)].map(([, part, text]) => [
      part,
      [...text.matchAll(/data-year="(\d+)" data-kind="(\w+)"/g)].map(([, year, kind]) => ({
        year: Number(year),
        kind,
      })),
    ]),
  );
// The lines on which the works of a crowded time are divided: their distance from the middle of the strip.
const LINES = [[], [0], [-6, 6], [-8, 0, 8]];

/** The works in order of time, in groups in which each follows the previous one by less than two years. */
function groups(list) {
  const all = [];
  for (const work of [...list].sort((a, b) => a.year - b.year)) {
    if (work.year - (all.at(-1)?.at(-1).year ?? -Infinity) < 2) all.at(-1).push(work);
    else all.push([work]);
  }
  return all;
}
/** The marks of a part. Within a group each work takes the first line that is free at its year. */
export function strip(list) {
  const marks = groups(list).flatMap(group => {
    const ends = [];
    const lines = group.map(({ year }) => {
      const free = ends.findIndex(end => year - end >= 2);
      const line = free < 0 ? ends.length : free;
      ends[line] = year;
      return line;
    });
    return group.map(({ year, kind }, n) =>
      SHAPES[kind](place(year), HEIGHT / 2 + LINES[ends.length][lines[n]]),
    );
  });
  return `<path class="line" d="M0 ${HEIGHT / 2}H${WIDTH}"/>${marks.join('')}`;
}

/** The page with its strips drawn again. */
export const drawn = html => {
  const parts = works(html);
  return html.replace(
    /(<a href="#([^"]+)"><span>[^<]*<\/span><svg class="strip"[^>]*>)[\s\S]*?(<\/svg>)/g,
    (_, before, part, after) => before + strip(parts[part]) + after,
  );
};
if (process.argv[1] === new URL(import.meta.url).pathname)
  writeFileSync(PAGE, drawn(readFileSync(PAGE, 'utf8')));
