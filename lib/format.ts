// Manual English formatting (India time, UTC+5:30). Avoids relying on Intl locale data, which differs between Hermes (phones) and browsers.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const monthName = (m: number) => FULL_MONTHS[m - 1];
export const num = (n: number | string) => String(n);

/** Shift to India time (UTC+5:30), then read with the UTC getters. */
const ist = (d: string | Date) => new Date(new Date(d).getTime() + 330 * 60_000);
const pad = (n: number) => String(n).padStart(2, '0');

export const fmtDate = (iso: string) => {
  const d = ist(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
export const fmtTime = (iso: string) => {
  const d = ist(iso);
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
};
export const fmtDateTime = (iso: string) => `${fmtDate(iso)}, ${fmtTime(iso)}`;
export const dateLine = (d = new Date()) => {
  const i = ist(d);
  return `${DAYS[i.getUTCDay()]}, ${i.getUTCDate()} ${FULL_MONTHS[i.getUTCMonth()]} ${i.getUTCFullYear()}`;
};

/** "12 min ago" within a day, otherwise the date. */
export function timeAgo(iso: string, now = Date.now()) {
  const mins = Math.round((now - new Date(iso).getTime()) / 60_000);
  if (mins >= 0 && mins < 60) return `${Math.max(1, mins)} min ago`;
  if (mins >= 60 && mins < 1440) return `${Math.floor(mins / 60)} h ago`;
  return fmtDate(iso);
}

/** Reading time for Bengali article text. Assumes ~180 words per minute. */
export function readingMinutes(texts: string[]): number {
  const words = texts.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}
