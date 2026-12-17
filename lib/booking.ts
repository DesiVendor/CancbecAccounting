// Booking rules shared by the server and the browser.
// The database enforces the same rules again (see supabase/migrations).

export const TZ = "America/Montreal";
export const OPEN = 9 * 60; // 9:00
export const CLOSE = 18 * 60; // 18:00
export const STEP = 30; // minutes between possible start times
export const LEAD_MINUTES = 120; // earliest booking: 2 hours from now
export const WINDOW_DAYS = 60; // latest booking: 60 days ahead

/** Offset of TZ from UTC, in minutes, at a given instant. */
function tzOffset(at: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return (asUtc - at.getTime()) / 60000;
}

/** The instant that is `minutes` after midnight on `date` (YYYY-MM-DD) in Montreal. */
export function montrealInstant(date: string, minutes: number): Date {
  const [y, m, d] = date.split("-").map(Number);
  const guess = new Date(Date.UTC(y, m - 1, d, 0, minutes));
  const first = new Date(guess.getTime() - tzOffset(guess) * 60000);
  // Re-check once in case the guess crossed a DST change.
  return new Date(guess.getTime() - tzOffset(first) * 60000);
}

/** Today's date in Montreal as YYYY-MM-DD. */
export function montrealToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(now);
}

export function addDays(date: string, n: number): string {
  const [y, m, d] = date.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}

/** 1 = Monday … 7 = Sunday */
export function isoWeekday(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return wd === 0 ? 7 : wd;
}

export function isValidDate(date: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date + "T00:00:00Z"));
}

/** Weekdays a client can pick, starting today. */
export function bookableDays(now = new Date()): string[] {
  const today = montrealToday(now);
  const days: string[] = [];
  for (let i = 0; i <= WINDOW_DAYS; i++) {
    const d = addDays(today, i);
    if (isoWeekday(d) <= 5) days.push(d);
  }
  return days;
}

export type Busy = { starts_at: string; ends_at: string };

/** Open start times on a date for an appointment of `duration` minutes. */
export function openSlots(date: string, duration: number, busy: Busy[], now = new Date()): string[] {
  if (!isValidDate(date) || isoWeekday(date) > 5) return [];
  const earliest = now.getTime() + LEAD_MINUTES * 60000;
  const latest = now.getTime() + WINDOW_DAYS * 86400000;
  const ranges = busy.map((b) => [Date.parse(b.starts_at), Date.parse(b.ends_at)] as const);
  const slots: string[] = [];
  for (let m = OPEN; m + duration <= CLOSE; m += STEP) {
    const start = montrealInstant(date, m).getTime();
    const end = start + duration * 60000;
    if (start < earliest || start > latest) continue;
    if (ranges.some(([s, e]) => start < e && end > s)) continue;
    slots.push(new Date(start).toISOString());
  }
  return slots;
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(new Date(iso));
}

export function formatDateLong(isoOrDate: string): string {
  const d = isoOrDate.length === 10 ? montrealInstant(isoOrDate, 12 * 60) : new Date(isoOrDate);
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(d);
}

export const bookingErrors: Record<string, string> = {
  invalid_service: "Please choose a service.",
  invalid_name: "Please enter your full name.",
  invalid_email: "Please enter a valid email address.",
  invalid_phone: "Please enter a phone number with at least 10 digits.",
  invalid_notes: "Notes are limited to 1,000 characters.",
  outside_hours: "That time is outside our hours (Monday to Friday, 9 AM to 6 PM).",
  outside_window: "Appointments can be booked from 2 hours to 60 days ahead.",
  duplicate_day: "You already have an appointment that day. Call us if you need a second one.",
  slot_taken: "Sorry, someone just booked that time. Please pick another.",
  unavailable: "Online booking is temporarily unavailable. Please call us to book.",
};
