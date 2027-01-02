/* What people can type (section 07): relaxed going in, one way coming out. */
import { MONTHS, daysIn, isoOf, partsOf } from './dates.ts';

export type DateReading = { iso: string } | { error: string };

const monthOf = (word: string) => (word.length < 3 ? 0 : MONTHS.findIndex((m) => m.toLowerCase().startsWith(word) || (word === 'sept' && m === 'September')) + 1);

/** Day first, as in India. No year means the next one coming up. */
export const readDate = (text: string, today: string): DateReading => {
  const unreadable = { error: 'Type a date like 5 Nov 2026' };
  const clean = text.trim().toLowerCase().replace(/^(mon|tue|wed|thu|fri|sat|sun)[a-z]*,?\s+/, '').replace(/,/g, ' ').replace(/\s+/g, ' ');
  let d: number; let m: number; let y: number | undefined;
  let hit: RegExpMatchArray | null;
  if ((hit = clean.match(/^(\d{1,2})[/\-. ](\d{1,2})(?:[/\-. ](\d{2}|\d{4}))?$/))) {
    d = Number(hit[1]); m = Number(hit[2]); y = hit[3] ? Number(hit[3]) : undefined;
  } else if ((hit = clean.match(/^(\d{1,2}) ?([a-z]+)(?: (\d{2}|\d{4}))?$/))) {
    d = Number(hit[1]); m = monthOf(hit[2] ?? ''); y = hit[3] ? Number(hit[3]) : undefined;
  } else if ((hit = clean.match(/^([a-z]+) ?(\d{1,2})(?: (\d{2}|\d{4}))?$/))) {
    m = monthOf(hit[1] ?? ''); d = Number(hit[2]); y = hit[3] ? Number(hit[3]) : undefined;
  } else return unreadable;
  if (m < 1 || m > 12 || d < 1) return unreadable;
  const now = partsOf(today).y;
  if (y !== undefined && y < 100) y += 2000;
  let year = y ?? now;
  if (y === undefined && d <= daysIn(year, m) && isoOf(year, m, d) < today) year += 1;
  /* 29 February with no year: the next year that has one. */
  if (y === undefined && m === 2 && d === 29) while (daysIn(year, 2) < 29 || isoOf(year, 2, 29) < today) year += 1;
  if (d > daysIn(year, m)) return { error: `${MONTHS[m - 1]} has ${daysIn(year, m)} days` };
  return { iso: isoOf(year, m, d) };
};

/** Minutes from midnight, or null. A bare hour from 7 to 11 is morning, 12 to 6 is afternoon; 13 and up is 24-hour. */
export const readTime = (text: string): number | null => {
  const hit = text.trim().toLowerCase().match(/^(\d{1,2})(?:[:. ]?(\d{2}))?\s*(a\.?m?\.?|p\.?m?\.?)?$/);
  if (!hit) return null;
  let h = Number(hit[1]);
  const min = Number(hit[2] ?? 0);
  const half = hit[3]?.[0];
  if (min > 59 || h > 23) return null;
  if (half) {
    if (h < 1 || h > 12) return null;
    h = (h % 12) + (half === 'p' ? 12 : 0);
  } else if (h >= 1 && h <= 6 && !(hit[1]?.startsWith('0'))) h += 12;
  return h * 60 + min;
};
