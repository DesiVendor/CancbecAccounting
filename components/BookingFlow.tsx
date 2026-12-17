"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { bookableDays, bookingErrors, formatDateLong, formatTime, TZ } from "@/lib/booking";
import { business, formatPrice, services, type Service } from "@/lib/site";
import { Icon } from "./Icon";
import { track } from "@/lib/track";

type Step = 1 | 2 | 3 | 4;
type Created = { ref: string; starts_at: string; ends_at: string; service_name: string; price: number };

const stepLabels = ["Service", "Date & time", "Your details", "Confirmed"];

function dayParts(date: string) {
  const d = new Date(date + "T12:00:00Z");
  return {
    weekday: new Intl.DateTimeFormat("en-CA", { weekday: "short", timeZone: "UTC" }).format(d),
    day: d.getUTCDate(),
    month: new Intl.DateTimeFormat("en-CA", { month: "short", timeZone: "UTC" }).format(d),
  };
}

function hourIn(iso: string) {
  return Number(new Intl.DateTimeFormat("en-CA", { timeZone: TZ, hour: "numeric", hourCycle: "h23" }).format(new Date(iso)));
}

function icsFor(b: Created) {
  const f = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const a = business.address;
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Canbec Accounting//Booking//EN", "BEGIN:VEVENT",
    `UID:${b.ref}@canbecaccounting`, `DTSTAMP:${f(new Date().toISOString())}`,
    `DTSTART:${f(b.starts_at)}`, `DTEND:${f(b.ends_at)}`,
    `SUMMARY:${b.service_name} – Canbec Accounting`,
    `LOCATION:${a.street}\\, ${a.city}\\, ${a.region} ${a.postal}`,
    `DESCRIPTION:Booking reference ${b.ref}. Phone ${business.phone}.`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
}

export function BookingFlow() {
  const params = useSearchParams();
  const preset = services.find((s) => s.slug === params.get("service"));
  const [step, setStep] = useState<Step>(preset ? 2 : 1);
  const [service, setService] = useState<Service | undefined>(preset);
  const days = useMemo(() => bookableDays(), []);
  const [date, setDate] = useState<string>(days[0]);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "", company: "" });
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<Created | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  // Until the client picks a date, skip ahead past days with no open times.
  const autoDate = useRef(true);

  // Load open times whenever the service or date changes.
  useEffect(() => {
    if (!service || step !== 2) return;
    let cancelled = false;
    setSlots(null);
    setSlotsError(null);
    fetch(`/api/availability?service=${service.slug}&date=${date}`, { cache: "no-store" })
      .then(async (r) => {
        const j = await r.json();
        if (cancelled) return;
        if (!r.ok) setSlotsError(bookingErrors[j.error] ?? bookingErrors.unavailable);
        else if (j.slots.length === 0 && autoDate.current && days.indexOf(date) < 10) {
          const next = days[days.indexOf(date) + 1];
          if (next) setDate(next);
        } else {
          autoDate.current = false;
          setSlots(j.slots);
        }
      })
      .catch(() => !cancelled && setSlotsError(bookingErrors.unavailable));
    return () => {
      cancelled = true;
    };
  }, [service, date, step, days]);

  function go(s: Step) {
    setStep(s);
    setError(null);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!service || !time) return;
    setSubmitting(true);
    setError(null);
    try {
      const r = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: service.slug, startsAt: time, ...form, agreed }),
      });
      const j = await r.json();
      if (!r.ok) {
        setError(bookingErrors[j.error] ?? "Something went wrong. Please try again or call us.");
        if (j.error === "slot_taken") {
          setTime(null);
          go(2);
        }
        return;
      }
      setCreated(j.booking);
      track("booking_confirmed", {
        service: service.slug,
        service_name: service.name,
        value: service.price,
        currency: "CAD",
      });
      go(4);
    } catch {
      setError("We couldn’t reach the server. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const morning = slots?.filter((s) => hourIn(s) < 12) ?? [];
  const afternoon = slots?.filter((s) => hourIn(s) >= 12) ?? [];

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Stepper */}
      <ol className="mx-auto mb-10 flex max-w-2xl items-center justify-between gap-2" aria-label="Booking steps">
        {stepLabels.map((label, i) => {
          const n = (i + 1) as Step;
          const done = step > n || step === 4;
          const current = step === n;
          return (
            <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
              <span
                aria-current={current ? "step" : undefined}
                className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold transition ${
                  done ? "bg-brand text-white" : current ? "bg-ink text-white" : "bg-mist text-muted"
                }`}
              >
                {done ? <Icon name="check" className="size-4" /> : n}
              </span>
              <span className={`hidden text-sm sm:block ${current ? "font-medium text-ink" : "text-muted"}`}>{label}</span>
              {i < stepLabels.length - 1 && <span className={`mx-1 h-px flex-1 ${done ? "bg-brand" : "bg-line"}`} />}
            </li>
          );
        })}
      </ol>

      <div className={`grid gap-6 ${step === 4 ? "" : "lg:grid-cols-[1fr_340px]"}`}>
        <div className="min-w-0">
          {/* STEP 1: Service */}
          {step === 1 && (
            <section aria-labelledby="s1" className="animate-rise">
              <h2 id="s1" className="text-2xl font-semibold tracking-tight sm:text-3xl">What can we help you with?</h2>
              <p className="mt-2 text-muted">Pick a service. Prices are in Canadian dollars.</p>
              <div className="mt-6 grid gap-3">
                {services.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => {
                      setService(s);
                      setTime(null);
                      track("booking_service_selected", { service: s.slug, value: s.price, currency: "CAD" });
                      go(2);
                    }}
                    className={`card card-hover group flex w-full items-center gap-4 p-5 text-left ${service?.slug === s.slug ? "ring-2 ring-brand" : ""}`}
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-tint text-brand">
                      <Icon name={s.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold tracking-tight">{s.name}</span>
                        {s.popular && <span className="rounded-full bg-[#fef7e0] px-2 py-0.5 text-[11px] font-semibold text-[#a05a00]">Popular</span>}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{s.summary}</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className={`block text-lg font-semibold ${s.price === 0 ? "text-g-green" : ""}`}>{formatPrice(s.price)}</span>
                      <span className="block text-xs text-muted">{s.duration}</span>
                    </span>
                    <Icon name="arrow" className="hidden size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand sm:block" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* STEP 2: Date and time */}
          {step === 2 && service && (
            <section aria-labelledby="s2" className="animate-rise">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 id="s2" className="text-2xl font-semibold tracking-tight sm:text-3xl">Choose a date and time</h2>
                  <p className="mt-2 text-muted">All times are Montreal time (Eastern).</p>
                </div>
                <div className="hidden gap-2 sm:flex">
                  {[-1, 1].map((dir) => (
                    <button
                      key={dir}
                      type="button"
                      aria-label={dir < 0 ? "Earlier dates" : "Later dates"}
                      onClick={() => stripRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" })}
                      className="grid size-9 place-items-center rounded-full bg-white shadow-sm ring-1 ring-line hover:bg-mist"
                    >
                      <Icon name="arrow" className={`size-4 ${dir < 0 ? "rotate-180" : ""}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div ref={stripRef} className="-mx-1 mt-6 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]" role="listbox" aria-label="Dates">
                {days.map((d) => {
                  const p = dayParts(d);
                  const active = d === date;
                  return (
                    <button
                      key={d}
                      type="button"
                      role="option"
                      aria-selected={active}
                      aria-label={formatDateLong(d)}
                      onClick={() => {
                        autoDate.current = false;
                        setDate(d);
                        setTime(null);
                      }}
                      className={`flex w-[72px] shrink-0 snap-start flex-col items-center rounded-2xl py-3 transition ${
                        active ? "bg-ink text-white shadow-lg" : "bg-white text-ink shadow-sm ring-1 ring-line hover:ring-ink/30"
                      }`}
                    >
                      <span className={`text-xs ${active ? "text-white/70" : "text-muted"}`}>{p.weekday}</span>
                      <span className="text-2xl font-semibold tracking-tight">{p.day}</span>
                      <span className={`text-xs ${active ? "text-white/70" : "text-muted"}`}>{p.month}</span>
                    </button>
                  );
                })}
              </div>

              <div className="card mt-6 p-6">
                <p className="font-medium">{formatDateLong(date)}</p>
                {slotsError && <p className="mt-4 rounded-2xl bg-[#fce8e6] p-4 text-sm text-[#a50e0e]">{slotsError} <a className="font-medium underline" href={business.phoneHref}>{business.phone}</a></p>}
                {!slotsError && slots === null && (
                  <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5" aria-busy="true">
                    {Array.from({ length: 10 }).map((_, i) => <div key={i} className="h-11 animate-pulse rounded-xl bg-mist" />)}
                  </div>
                )}
                {!slotsError && slots?.length === 0 && (
                  <p className="mt-4 text-muted">No times left on this day. Please pick another date.</p>
                )}
                {!slotsError && !!slots?.length && (
                  <div className="mt-5 space-y-5">
                    {[["Morning", morning], ["Afternoon", afternoon]].map(([label, list]) =>
                      (list as string[]).length ? (
                        <div key={label as string}>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{label as string}</p>
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                            {(list as string[]).map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => setTime(s)}
                                aria-pressed={time === s}
                                className={`h-11 rounded-xl text-sm font-medium transition ${
                                  time === s ? "bg-brand text-white shadow-md" : "bg-brand-tint/60 text-brand-dark hover:bg-brand-tint"
                                }`}
                              >
                                {formatTime(s)}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null
                    )}
                  </div>
                )}
              </div>
              {error && <p className="mt-4 rounded-2xl bg-[#fce8e6] p-4 text-sm text-[#a50e0e]" role="alert">{error}</p>}

              <div className="mt-6 flex items-center justify-between">
                <button type="button" onClick={() => go(1)} className="rounded-full px-5 py-3 font-medium text-brand hover:bg-brand-tint">Change service</button>
                <button
                  type="button"
                  disabled={!time}
                  onClick={() => go(3)}
                  className="rounded-full bg-brand px-7 py-3 font-medium text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
                >
                  Continue
                </button>
              </div>
            </section>
          )}

          {/* STEP 3: Details */}
          {step === 3 && service && time && (
            <section aria-labelledby="s3" className="animate-rise">
              <h2 id="s3" className="text-2xl font-semibold tracking-tight sm:text-3xl">Your details</h2>
              <p className="mt-2 text-muted">We use these only to confirm and manage your appointment.</p>
              <form onSubmit={submit} className="card mt-6 space-y-5 p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" autoComplete="name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required minLength={2} maxLength={100} />
                  <Field label="Phone" type="tel" autoComplete="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required pattern="[\d\s()+\-.]{10,30}" placeholder="514 555 0123" maxLength={30} />
                </div>
                <Field label="Email" type="email" autoComplete="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required maxLength={200} />
                <label className="block">
                  <span className="text-sm font-medium">Anything we should know? <span className="font-normal text-muted">(optional)</span></span>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    maxLength={1000}
                    rows={3}
                    placeholder="E.g. tax year, type of business, notice you received"
                    className="mt-1.5 w-full rounded-2xl border border-line bg-white px-4 py-3 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15"
                  />
                  <span className="mt-1 block text-xs text-muted">Please don’t include your SIN or other sensitive numbers.</span>
                </label>
                {/* Honeypot for bots */}
                <input type="text" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="hidden" aria-hidden="true" />

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-mist p-4 text-sm">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} required className="mt-0.5 size-5 shrink-0 accent-[var(--color-brand)]" />
                  <span>
                    I agree to the{" "}
                    <Link href="/booking-policy" target="_blank" className="font-medium text-brand underline-offset-4 hover:underline">booking policy</Link>
                    , including 24 hours’ notice to cancel or reschedule.
                  </span>
                </label>

                {error && <p className="rounded-2xl bg-[#fce8e6] p-4 text-sm text-[#a50e0e]" role="alert">{error}</p>}

                <div className="flex flex-col-reverse items-center justify-between gap-3 pt-2 sm:flex-row">
                  <button type="button" onClick={() => go(2)} className="rounded-full px-5 py-3 font-medium text-brand hover:bg-brand-tint">Back</button>
                  <button
                    type="submit"
                    disabled={submitting || !agreed}
                    className="w-full rounded-full bg-brand px-8 py-3.5 font-medium text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-line disabled:text-muted sm:w-auto"
                  >
                    {submitting ? "Booking…" : "Confirm booking"}
                  </button>
                </div>
              </form>
            </section>
          )}

          {/* STEP 4: Confirmed */}
          {step === 4 && created && (
            <section className="animate-rise mx-auto max-w-xl text-center" aria-live="polite">
              <span className="mx-auto grid size-20 place-items-center rounded-full bg-g-green text-white shadow-lg shadow-g-green/30">
                <Icon name="check" className="size-10" />
              </span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">You’re booked.</h2>
              <p className="mt-2 text-lg text-muted">See you soon, {form.name.split(" ")[0]}.</p>

              <div className="card mt-8 p-6 text-left sm:p-8">
                <dl className="divide-y divide-line">
                  <Row k="Service" v={created.service_name} />
                  <Row k="Date" v={formatDateLong(created.starts_at)} />
                  <Row k="Time" v={`${formatTime(created.starts_at)} – ${formatTime(created.ends_at)}`} />
                  <Row k="Price" v={formatPrice(created.price)} />
                  <Row k="Where" v={`${business.address.street}, ${business.address.city}`} />
                  <Row k="Reference" v={<span className="font-mono text-lg font-semibold tracking-wider text-brand">{created.ref}</span>} />
                </dl>
              </div>
              <p className="mt-4 text-sm text-muted">Save your reference. You’ll need it with your email to cancel or reschedule.</p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={icsFor(created)} download={`canbec-${created.ref}.ics`} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-white hover:bg-black">
                  <Icon name="calendar" className="size-5" /> Add to calendar
                </a>
                <Link href="/book/manage" className="rounded-full bg-mist px-6 py-3 font-medium hover:bg-line">Manage booking</Link>
              </div>
            </section>
          )}
        </div>

        {/* Summary sidebar */}
        {step !== 4 && (
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Your appointment</p>
              {service ? (
                <>
                  <p className="mt-3 text-lg font-semibold leading-snug tracking-tight">{service.name}</p>
                  <div className="mt-4 space-y-2.5 text-sm">
                    <p className="flex items-center gap-2 text-ink-2"><Icon name="clock" className="size-4 text-muted" /> {service.duration}</p>
                    <p className="flex items-center gap-2 text-ink-2">
                      <Icon name="calendar" className="size-4 text-muted" />
                      {time ? `${formatDateLong(time)}, ${formatTime(time)}` : <span className="text-muted">Pick a date and time</span>}
                    </p>
                    <p className="flex items-center gap-2 text-ink-2"><Icon name="pin" className="size-4 text-muted" /> {business.address.city}, {business.address.region}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <span className="text-sm text-muted">Price</span>
                    <span className={`text-xl font-semibold ${service.price === 0 ? "text-g-green" : ""}`}>{formatPrice(service.price)}</span>
                  </div>
                </>
              ) : (
                <p className="mt-3 text-sm text-muted">Choose a service to get started.</p>
              )}
            </div>
            <p className="mt-4 px-2 text-center text-xs text-muted">
              Prefer to talk? <a href={business.phoneHref} className="font-medium text-ink">{business.phone}</a>
            </p>
          </aside>
        )}
      </div>
    </div>
  );
}

function Field({
  label, value, onChange, ...rest
}: { label: string; value: string; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        {...rest}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 h-12 w-full rounded-2xl border border-line bg-white px-4 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15"
      />
    </label>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt className="text-sm text-muted">{k}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}
