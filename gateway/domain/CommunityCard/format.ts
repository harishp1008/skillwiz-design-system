const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const minute = 60_000;
const hour = 60 * minute;
const day = 24 * hour;

/** “31 Aug 2026”. */
export const fullDate = (d: Date) => `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;

/** Plain words for the first 30 days, then the full date. */
export function plainTime(d: Date, now = Date.now()) {
  const age = now - d.getTime();
  if (age < minute) return 'Just now';
  if (age > 30 * day) return fullDate(d);
  const [n, unit] = age < hour ? [Math.floor(age / minute), 'minute'] : age < day ? [Math.floor(age / hour), 'hour'] : [Math.floor(age / day), 'day'];
  return `${n} ${unit}${n === 1 ? '' : 's'} ago`;
}

/** “1.2 MB”. */
export const fileSize = (bytes: number) => (bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`);
