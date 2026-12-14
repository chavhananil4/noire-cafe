"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CONTACT } from "@/lib/content";
import {
  MAX_GUESTS,
  RESERVATION_FIELDS,
  formatLongDate,
  formatTime,
  timeSlots,
  toISODate,
  validateReservation,
  type ReservationField,
  type ReservationInput,
} from "@/lib/reservation";

interface FieldProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onBlur: () => void;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  className: string;
}

const EMPTY: ReservationInput = { name: "", email: "", phone: "", date: "", time: "", guests: "" };
const SLOTS = timeSlots();

const inputClass =
  "w-full border-0 border-b bg-transparent px-0 py-3 text-[1.05rem] text-crema outline-none transition-colors placeholder:text-steam/50 focus:border-champagne [color-scheme:dark]";

function bookingSummary(values: ReservationInput, ref: string) {
  return [
    `Reservation request ${ref}`,
    `Name: ${values.name.trim()}`,
    `Date: ${formatLongDate(values.date)}`,
    `Time: ${formatTime(values.time)}`,
    `Guests: ${values.guests}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
  ].join("\n");
}

export default function Reservation() {
  const [values, setValues] = useState<ReservationInput>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<ReservationField, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);
  const dateInput = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();

  const errors = useMemo(() => validateReservation(values), [values]);

  // The earliest bookable date is today, set on the element so server and client markup match.
  useEffect(() => {
    if (dateInput.current) dateInput.current.min = toISODate(new Date());
  }, []);

  const onChange = (field: ReservationField) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
  };
  const onBlur = (field: ReservationField) => () => setTouched((t) => ({ ...t, [field]: true }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    setTouched(Object.fromEntries(RESERVATION_FIELDS.map((f) => [f, true])));
    const firstInvalid = RESERVATION_FIELDS.find((f) => errors[f]);
    if (firstInvalid) {
      document.getElementById(`res-${firstInvalid}`)?.focus();
      return;
    }
    setStatus("submitting");
    // There is no booking server. This short pause only gives the interface a clear "working" state.
    window.setTimeout(() => {
      const code = Math.random().toString(36).slice(2, 6).toUpperCase();
      setReference(`NC-${values.date.replace(/-/g, "").slice(2)}-${code}`);
      setStatus("done");
    }, 700);
  };

  const reset = () => {
    setValues(EMPTY);
    setTouched({});
    setStatus("idle");
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bookingSummary(values, reference));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const shown = (field: ReservationField) => (touched[field] ? errors[field] : undefined);
  const invalidCount = RESERVATION_FIELDS.filter((f) => touched[f] && errors[f]).length;
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Reservation request ${reference}`)}&body=${encodeURIComponent(bookingSummary(values, reference))}`;

  const field = (name: ReservationField, label: string, control: (props: FieldProps) => ReactNode) => {
    const error = shown(name);
    return (
      <div>
        <label htmlFor={`res-${name}`} className="block text-[0.8rem] tracking-[0.14em] text-steam">
          {label}
        </label>
        {control({
          id: `res-${name}`,
          name,
          value: values[name],
          onChange: onChange(name),
          onBlur: onBlur(name),
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `res-${name}-error` : undefined,
          className: `${inputClass} ${error ? "border-[#e0826a]" : "border-champagne/30"}`,
        })}
        <p id={`res-${name}-error`} className="min-h-[1.4rem] pt-1 text-[0.85rem] text-[#f0a38d]">
          {error}
        </p>
      </div>
    );
  };

  return (
    <section id="reserve" className="relative px-6 py-28 md:px-14 md:py-40">
      <div className="mx-auto grid max-w-[88rem] gap-16 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
        <div>
          <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-normal leading-none text-crema">Reserve a table</h2>
          <p className="mt-6 max-w-sm text-steam">
            Tell us when you would like to come. Tables are held for 15 minutes, and groups of up to {MAX_GUESTS} can book here.
          </p>
          <dl className="mt-10 max-w-sm divide-y divide-champagne/15 border-y border-champagne/15">
            {CONTACT.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-6 py-3">
                <dt className="text-steam">{h.days}</dt>
                <dd className="text-crema">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border border-champagne/20 bg-roast/70 p-7 md:p-12">
          <AnimatePresence mode="wait" initial={false}>
            {status !== "done" ? (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                aria-label="Table reservation request"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                {invalidCount > 0 && (
                  <p role="alert" className="mb-6 border-l-2 border-[#e0826a] pl-4 text-[0.95rem] text-[#f0a38d]">
                    {invalidCount === 1 ? "One field needs attention." : `${invalidCount} fields need attention.`}
                  </p>
                )}
                <div className="grid gap-x-8 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    {field("name", "Full name", (p) => (
                      <input type="text" autoComplete="name" placeholder="Your name" {...p} />
                    ))}
                  </div>
                  {field("email", "Email", (p) => (
                    <input type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" {...p} />
                  ))}
                  {field("phone", "Phone", (p) => (
                    <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+00 000 000 0000" {...p} />
                  ))}
                  {field("date", "Date", (p) => (
                    <input type="date" autoComplete="off" ref={dateInput} {...p} />
                  ))}
                  {field("time", "Time", (p) => (
                    <select {...p}>
                      <option value="" className="bg-roast">
                        Choose a time
                      </option>
                      {SLOTS.map((s) => (
                        <option key={s} value={s} className="bg-roast">
                          {formatTime(s)}
                        </option>
                      ))}
                    </select>
                  ))}
                  <div className="sm:col-span-2">
                    {field("guests", "Guests", (p) => (
                      <select {...p}>
                        <option value="" className="bg-roast">
                          Number of guests
                        </option>
                        {Array.from({ length: MAX_GUESTS }, (_, i) => (
                          <option key={i + 1} value={String(i + 1)} className="bg-roast">
                            {i + 1} {i === 0 ? "guest" : "guests"}
                          </option>
                        ))}
                      </select>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-4 flex w-full items-center justify-center gap-3 border border-champagne bg-champagne px-8 py-4 text-[0.85rem] tracking-[0.2em] text-espresso transition-colors hover:bg-transparent hover:text-champagne disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "submitting" && (
                    <span className="h-4 w-4 animate-spin rounded-full border border-espresso/30 border-t-espresso motion-reduce:animate-none" aria-hidden="true" />
                  )}
                  {status === "submitting" ? "Preparing your request" : "Request reservation"}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                role="status"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="font-display text-4xl text-crema">Your request is ready</h3>
                <p className="mt-4 text-steam">
                  This website is not connected to a booking system yet, so nothing has been sent or saved. Email the request below, or call us on{" "}
                  <a href={CONTACT.phoneHref} className="text-champagne underline underline-offset-4">
                    {CONTACT.phone}
                  </a>
                  , to hold your table.
                </p>
                <dl className="mt-8 divide-y divide-champagne/15 border-y border-champagne/15">
                  {[
                    ["Reference", reference],
                    ["Name", values.name.trim()],
                    ["Date", formatLongDate(values.date)],
                    ["Time", formatTime(values.time)],
                    ["Guests", values.guests],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 py-3">
                      <dt className="text-steam">{k}</dt>
                      <dd className="text-crema">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={mailto}
                    className="border border-champagne bg-champagne px-6 py-3 text-[0.8rem] tracking-[0.16em] text-espresso transition-colors hover:bg-transparent hover:text-champagne"
                  >
                    Email this request
                  </a>
                  <button
                    type="button"
                    onClick={copy}
                    className="border border-champagne/50 px-6 py-3 text-[0.8rem] tracking-[0.16em] text-crema transition-colors hover:border-champagne hover:text-champagne"
                  >
                    {copied ? "Copied" : "Copy details"}
                  </button>
                  <button type="button" onClick={reset} className="px-4 py-3 text-[0.8rem] tracking-[0.16em] text-steam underline underline-offset-4 hover:text-crema">
                    Make another request
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
