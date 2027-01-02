/* Days are “YYYY-MM-DD” strings, times are minutes from midnight. All arithmetic is in UTC, so no device time zone leaks in. */

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const pad = (n: number) => String(n).padStart(2, '0');
export const isoOf = (y: number, m: number, d: number) => { const t = new Date(Date.UTC(y, m - 1, d)); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`; };
export const partsOf = (iso: string) => ({ y: Number(iso.slice(0, 4)), m: Number(iso.slice(5, 7)), d: Number(iso.slice(8, 10)) });
export const weekdayOf = (iso: string) => { const { y, m, d } = partsOf(iso); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };
export const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const addDays = (iso: string, n: number) => { const { y, m, d } = partsOf(iso); return isoOf(y, m, d + n); };
/** The same day n months on, or the month's last day when it has no such day. */
export const addMonths = (iso: string, n: number) => {
  const { y, m, d } = partsOf(iso);
  const first = partsOf(isoOf(y, m + n, 1));
  return isoOf(first.y, first.m, Math.min(d, daysIn(first.y, first.m)));
};

export const clockOf = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
export const minutesOf = (clock: string) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3, 5));

/** Tokens: dddd ddd DD D MMMM MMM MM YYYY YY. */
export const formatDate = (iso: string, format = 'ddd, D MMM YYYY') => {
  const { y, m, d } = partsOf(iso);
  const day = WEEKDAYS[weekdayOf(iso)] ?? '';
  const month = MONTHS[m - 1] ?? '';
  const map: Record<string, string> = { dddd: day, ddd: day.slice(0, 3), DD: pad(d), D: String(d), MMMM: month, MMM: month.slice(0, 3), MM: pad(m), YYYY: String(y), YY: pad(y % 100) };
  return format.replace(/dddd|ddd|DD|D|MMMM|MMM|MM|YYYY|YY/g, (t) => map[t] ?? t);
};
/** Tokens: HH hh h mm A. */
export const formatTime = (minutes: number, format = 'h:mm A') => {
  const h = Math.floor(minutes / 60);
  const h12 = h % 12 || 12;
  const map: Record<string, string> = { HH: pad(h), hh: pad(h12), h: String(h12), mm: pad(minutes % 60), A: h < 12 ? 'AM' : 'PM' };
  return format.replace(/HH|hh|h|mm|A/g, (t) => map[t] ?? t);
};

/** The day and time it is at that instant in that time zone. */
export const inZone = (at: Date, timeZone: string) => {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(at);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { date: isoOf(get('year'), get('month'), get('day')), minutes: get('hour') * 60 + get('minute') };
};
/** “+05:30” for that wall-clock moment in that zone. */
export const offsetOf = (iso: string, minutes: number, timeZone: string) => {
  const { y, m, d } = partsOf(iso);
  const wall = Date.UTC(y, m - 1, d, 0, minutes);
  const there = inZone(new Date(wall), timeZone);
  const p = partsOf(there.date);
  const diff = (Date.UTC(p.y, p.m - 1, p.d, 0, there.minutes) - wall) / 60000;
  const abs = Math.abs(diff);
  return `${diff < 0 ? '-' : '+'}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`;
};
/** The helper text under the field. */
export const zoneName = (timeZone: string) => {
  if (timeZone === 'Asia/Kolkata') return 'India time (IST)';
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, timeZoneName: 'long' }).formatToParts(new Date());
  return parts.find((p) => p.type === 'timeZoneName')?.value ?? timeZone;
};
