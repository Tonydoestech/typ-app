import type { TypEvent } from '@/content/types';

// Arizona doesn't use daylight saving: always UTC-7.
const AZ_OFFSET_H = 7;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function dateParts(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return { y, m, d, mon: MON[m - 1], dow: DOW[dow] };
}

export function fmtTime(t: string) {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'pm' : 'am'}`;
}

export function eventStart(e: TypEvent): Date {
  const { y, m, d } = dateParts(e.date);
  const [h, min] = e.time.split(':').map(Number);
  return new Date(Date.UTC(y, m - 1, d, h + AZ_OFFSET_H, min));
}

export function eventEnd(e: TypEvent): Date {
  if (e.endTime) {
    const { y, m, d } = dateParts(e.date);
    const [h, min] = e.endTime.split(':').map(Number);
    const end = new Date(Date.UTC(y, m - 1, d, h + AZ_OFFSET_H, min));
    if (end > eventStart(e)) return end;
  }
  return new Date(eventStart(e).getTime() + 2 * 3600e3);
}

export function isUpcoming(e: TypEvent, now = new Date()) {
  return eventEnd(e) > now;
}

/** "Mar 25, 2026" */
export function fmtNewsDate(date: string) {
  const { y, d, mon } = dateParts(date);
  return `${mon} ${d}, ${y}`;
}

/** "Wed, Dec 9 · 5:30 pm" */
export function fmtEventShort(e: TypEvent) {
  const p = dateParts(e.date);
  return `${p.dow}, ${p.mon} ${p.d} · ${fmtTime(e.time)}`;
}

export function isOnline(e: TypEvent) {
  return /webinar|virtual|online/i.test(e.type) || /teams|zoom|online/i.test(e.venue);
}
