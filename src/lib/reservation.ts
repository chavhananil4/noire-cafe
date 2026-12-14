export interface ReservationInput {
  name: string;
  email: string;
  phone: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  guests: string;
}

export type ReservationField = keyof ReservationInput;
export type ReservationErrors = Partial<Record<ReservationField, string>>;

export const RESERVATION_FIELDS: ReservationField[] = ["name", "email", "phone", "date", "time", "guests"];

export const OPENING_MINUTES = 8 * 60; // 08:00
export const LAST_SEATING_MINUTES = 21 * 60 + 30; // 21:30
export const SLOT_STEP = 30;
export const MAX_GUESTS = 12;
export const MAX_DAYS_AHEAD = 90;
export const MIN_LEAD_MINUTES = 30;

export function timeSlots(): string[] {
  const slots: string[] = [];
  for (let m = OPENING_MINUTES; m <= LAST_SEATING_MINUTES; m += SLOT_STEP) {
    slots.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return slots;
}

export function formatTime(slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Parse YYYY-MM-DD as a local date. Returns null for impossible dates such as 2026-02-31. */
export function parseLocalDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return date;
}

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatLongDate(value: string): string {
  const date = parseLocalDate(value);
  if (!date) return value;
  return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

export function validateReservation(input: ReservationInput, now: Date = new Date()): ReservationErrors {
  const errors: ReservationErrors = {};

  const name = input.name.trim();
  if (!name) errors.name = "Enter the name for the booking.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 60) errors.name = "Name must be 60 characters or fewer.";
  else if (!/\p{L}/u.test(name) || !/^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u.test(name)) {
    errors.name = "Use letters, spaces, apostrophes or hyphens only.";
  }

  const email = input.email.trim();
  if (!email) errors.email = "Enter an email address.";
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  const phone = input.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "Enter a phone number.";
  else if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Enter a phone number with 7 to 15 digits.";
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const date = input.date ? parseLocalDate(input.date) : null;
  if (!input.date) errors.date = "Choose a date.";
  else if (!date) errors.date = "Enter a valid date.";
  else if (date.getTime() < today.getTime()) errors.date = "Choose today or a later date.";
  else {
    const limit = new Date(today);
    limit.setDate(limit.getDate() + MAX_DAYS_AHEAD);
    if (date.getTime() > limit.getTime()) errors.date = `We take bookings up to ${MAX_DAYS_AHEAD} days ahead.`;
  }

  if (!input.time) errors.time = "Choose a time.";
  else if (!timeSlots().includes(input.time)) errors.time = "Choose one of the listed times.";
  else if (date && date.getTime() === today.getTime()) {
    const [h, m] = input.time.split(":").map(Number);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    if (h * 60 + m < nowMinutes + MIN_LEAD_MINUTES) {
      errors.time = `Choose a time at least ${MIN_LEAD_MINUTES} minutes from now.`;
    }
  }

  const guests = Number(input.guests);
  if (!input.guests) errors.guests = "Choose the number of guests.";
  else if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS) {
    errors.guests = `Online requests cover 1 to ${MAX_GUESTS} guests. Call us for larger groups.`;
  }

  return errors;
}
