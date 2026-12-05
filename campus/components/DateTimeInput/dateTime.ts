/* Date and time helpers for the Date & time input. Dates travel as 'YYYY-MM-DD' and times as 'HH:mm' (24 hour), so there is no time zone maths:
   the field shows what the proctor typed, in the proctor's zone. All calendar maths runs in UTC only to avoid daylight-saving surprises. */

export type IsoDate = string;
export type Clock = string;

export const DATE_FORMAT_HINT = 'DD MMM YYYY';
export const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
export const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const;
export const WEEKDAYS_SHORT = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const;
export const WEEKDAYS_LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

const pad = (n: number) => String(n).padStart(2, '0');
const at = <T,>(list: readonly T[], i: number) => list[i] as T;

export interface Ymd { y: number; m: number; d: number }

export const toIso = ({ y, m, d }: Ymd): IsoDate => `${String(y).padStart(4, '0')}-${pad(m)}-${pad(d)}`;

export function fromIso(iso: IsoDate): Ymd | null {
  const hit = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!hit) return null;
  const ymd = { y: Number(hit[1]), m: Number(hit[2]), d: Number(hit[3]) };
  return isRealDate(ymd) ? ymd : null;
}

export const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const isRealDate = ({ y, m, d }: Ymd) => m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);

/** Today on this computer's clock. */
export function todayIso(now = new Date()): IsoDate {
  return toIso({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() });
}

export function addDays(iso: IsoDate, n: number): IsoDate {
  const p = fromIso(iso);
  if (!p) return iso;
  const t = new Date(Date.UTC(p.y, p.m - 1, p.d + n));
  return toIso({ y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() });
}

/** Moves by whole months and keeps the day, or the last day of a shorter month. */
export function addMonths(iso: IsoDate, n: number): IsoDate {
  const p = fromIso(iso);
  if (!p) return iso;
  const index = p.y * 12 + (p.m - 1) + n;
  const y = Math.floor(index / 12);
  const m = (index % 12) + 1;
  return toIso({ y, m, d: Math.min(p.d, daysInMonth(y, m)) });
}

/** 0 for Monday to 6 for Sunday. */
export const weekdayIndex = (iso: IsoDate): number => {
  const p = fromIso(iso);
  return p ? (new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay() + 6) % 7 : 0;
};

export const clamp = (iso: IsoDate, min?: IsoDate, max?: IsoDate): IsoDate => (min && iso < min ? min : max && iso > max ? max : iso);
export const inRange = (iso: IsoDate, min?: IsoDate, max?: IsoDate) => !(min && iso < min) && !(max && iso > max);

/** 21 Oct 2026 */
export function formatDate(iso: IsoDate): string {
  const p = fromIso(iso);
  return p ? `${p.d} ${at(MONTHS_SHORT, p.m - 1)} ${p.y}` : '';
}
/** Wednesday, 21 October 2026 */
export function formatDateLong(iso: IsoDate): string {
  const p = fromIso(iso);
  return p ? `${at(WEEKDAYS_LONG, weekdayIndex(iso))}, ${p.d} ${at(MONTHS_LONG, p.m - 1)} ${p.y}` : '';
}
/** 21 October 2026, for the button name */
export function formatDateWords(iso: IsoDate): string {
  const p = fromIso(iso);
  return p ? `${p.d} ${at(MONTHS_LONG, p.m - 1)} ${p.y}` : '';
}
/** 21 Oct */
export function formatDayMonth(iso: IsoDate): string {
  const p = fromIso(iso);
  return p ? `${p.d} ${at(MONTHS_SHORT, p.m - 1)}` : '';
}
/** October 2026 */
export const formatMonth = (y: number, m: number) => `${at(MONTHS_LONG, m - 1)} ${y}`;

/** The weeks of a month, Monday first. Cells outside the month are null. */
export function monthGrid(y: number, m: number): (IsoDate | null)[][] {
  const first = weekdayIndex(toIso({ y, m, d: 1 }));
  const cells: (IsoDate | null)[] = [...Array<null>(first).fill(null)];
  for (let d = 1; d <= daysInMonth(y, m); d++) cells.push(toIso({ y, m, d }));
  while (cells.length % 7) cells.push(null);
  const weeks: (IsoDate | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export type ParseResult<T> = { ok: true; value: T } | { ok: false; reason: 'empty' | 'unreadable' | 'nonexistent' };

function monthFromWord(word: string): number | null {
  const w = word.toLowerCase().replace(/\.$/, '');
  if (w.length < 3) return null;
  const i = MONTHS_LONG.findIndex((name) => name.toLowerCase().startsWith(w) || (w === 'sept' && name === 'September'));
  return i < 0 ? null : i + 1;
}
const fullYear = (text: string | undefined, fallback: number) => (text === undefined ? fallback : text.length === 2 ? 2000 + Number(text) : Number(text));

/** Day first. Accepts 21/10/2026, 21-10, 21 oct, 21 October 2026, today, tomorrow and yesterday. No year means this year. */
export function parseDate(text: string, today: IsoDate): ParseResult<IsoDate> {
  const t = text.trim().toLowerCase();
  if (!t) return { ok: false, reason: 'empty' };
  if (t === 'today') return { ok: true, value: today };
  if (t === 'tomorrow') return { ok: true, value: addDays(today, 1) };
  if (t === 'yesterday') return { ok: true, value: addDays(today, -1) };
  const thisYear = fromIso(today)?.y ?? new Date().getFullYear();
  let ymd: Ymd | null = null;
  const numeric = /^(\d{1,2})[/\-. ](\d{1,2})(?:[/\-. ](\d{4}|\d{2}))?$/.exec(t);
  const worded = /^(\d{1,2})(?:st|nd|rd|th)?[\s\-/.]*(?:of\s+)?([a-z]{3,9})\.?(?:[\s,\-/.]*(\d{4}|\d{2}))?$/.exec(t);
  if (numeric) ymd = { d: Number(numeric[1]), m: Number(numeric[2]), y: fullYear(numeric[3], thisYear) };
  else if (worded) {
    const m = monthFromWord(worded[2] ?? '');
    if (m) ymd = { d: Number(worded[1]), m, y: fullYear(worded[3], thisYear) };
  }
  if (!ymd) return { ok: false, reason: 'unreadable' };
  return isRealDate(ymd) ? { ok: true, value: toIso(ymd) } : { ok: false, reason: 'nonexistent' };
}

/** Reads 10, 10:15, 1015, 2pm, 2:30 pm and 14:00. A number alone is read on the 24 hour clock, so 2 is 02:00; type 2pm for the afternoon. */
export function parseTime(text: string): ParseResult<Clock> {
  const t = text.trim().toLowerCase().replace(/\./g, '');
  if (!t) return { ok: false, reason: 'empty' };
  const hit = /^(\d{1,2})(?::?(\d{2}))?\s*(am|pm|a|p)?$/.exec(t);
  if (!hit) return { ok: false, reason: 'unreadable' };
  let h = Number(hit[1]);
  const min = Number(hit[2] ?? 0);
  const meridiem = hit[3]?.[0];
  if (meridiem) {
    if (h < 1 || h > 12) return { ok: false, reason: 'nonexistent' };
    if (meridiem === 'p' && h < 12) h += 12;
    if (meridiem === 'a' && h === 12) h = 0;
  }
  if (h > 23 || min > 59) return { ok: false, reason: 'nonexistent' };
  return { ok: true, value: `${pad(h)}:${pad(min)}` };
}

/** 10:00 AM */
export function formatTime(clock: Clock): string {
  const hit = /^(\d{2}):(\d{2})$/.exec(clock);
  if (!hit) return '';
  const h = Number(hit[1]);
  return `${h % 12 === 0 ? 12 : h % 12}:${hit[2]} ${h < 12 ? 'AM' : 'PM'}`;
}

export const clockMinutes = (clock: Clock) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3, 5));
export const minutesClock = (total: number): Clock => `${pad(Math.floor(total / 60) % 24)}:${pad(total % 60)}`;

/** Every time from `from` to `to`, `step` minutes apart. */
export function timeOptions(step = 15, from: Clock = '00:00', to: Clock = '23:45'): Clock[] {
  const out: Clock[] = [];
  for (let m = clockMinutes(from); m <= clockMinutes(to); m += step) out.push(minutesClock(m));
  return out;
}

/** The date and time `minutes` after the start. */
export function addMinutes(date: IsoDate, time: Clock, minutes: number): { date: IsoDate; time: Clock } {
  const total = clockMinutes(time) + minutes;
  return { date: addDays(date, Math.floor(total / 1440)), time: minutesClock(((total % 1440) + 1440) % 1440) };
}

/** 3h, 1h 30m, 45m */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h ? `${h}h` : '', m ? `${m}m` : ''].filter(Boolean).join(' ');
}
