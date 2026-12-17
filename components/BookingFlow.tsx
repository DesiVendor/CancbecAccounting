"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { BOOKING_URL, business, formatPrice, services } from "@/lib/site";
import { Icon } from "./Icon";

const checklist = [
  "Photo ID and your SIN (for tax returns)",
  "All slips: T4, T5, RL-1, RL-3 and others",
  "Receipts for deductions: medical, donations, childcare, RRSP",
  "Last year’s notices of assessment (CRA and Revenu Québec)",
  "For businesses: sales and expense records, bank statements, GST/QST numbers",
];

export function BookingFlow() {
  const params = useSearchParams();
  const initial = services.find((s) => s.slug === params.get("service"))?.slug ?? services[0].slug;
  const [selected, setSelected] = useState(initial);
  const [agreed, setAgreed] = useState(false);
  const service = services.find((s) => s.slug === selected)!;

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Step 1: choose */}
      <section className="card p-6 sm:p-8 lg:col-span-3" aria-labelledby="step1">
        <p className="text-sm font-semibold text-brand">Step 1</p>
        <h2 id="step1" className="mt-1 text-2xl font-semibold tracking-tight">Choose a service</h2>
        <fieldset className="mt-6 grid gap-3 sm:grid-cols-2">
          <legend className="sr-only">Service</legend>
          {services.map((s) => {
            const active = s.slug === selected;
            return (
              <label
                key={s.slug}
                className={`flex cursor-pointer flex-col rounded-2xl border p-4 transition ${
                  active ? "border-brand bg-brand-tint/60 ring-1 ring-brand" : "border-line hover:border-ink/20"
                }`}
              >
                <input
                  type="radio"
                  name="service"
                  value={s.slug}
                  checked={active}
                  onChange={() => setSelected(s.slug)}
                  className="sr-only"
                />
                <span className="text-[15px] font-medium leading-snug">{s.name}</span>
                <span className="mt-2 text-sm text-muted">
                  {s.duration} · <span className={s.price === 0 ? "font-medium text-g-green" : ""}>{formatPrice(s.price)}</span>
                </span>
              </label>
            );
          })}
        </fieldset>
      </section>

      {/* Summary + step 2 */}
      <aside className="flex flex-col gap-6 lg:col-span-2">
        <section className="card p-6 sm:p-8" aria-labelledby="summary">
          <p className="text-sm font-semibold text-brand">Step 2</p>
          <h2 id="summary" className="mt-1 text-2xl font-semibold tracking-tight">Review and book</h2>
          <div className="mt-6 rounded-2xl bg-mist p-5">
            <p className="font-medium">{service.name}</p>
            <p className="mt-1 text-sm text-muted">{service.summary}</p>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
              <span className="inline-flex items-center gap-1.5 text-muted"><Icon name="clock" className="size-4" /> {service.duration}</span>
              <span className="text-lg font-semibold">{formatPrice(service.price)}</span>
            </div>
          </div>

          <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-[var(--color-brand)]"
            />
            <span>
              I have read and agree to the{" "}
              <Link href="/booking-policy" target="_blank" className="font-medium text-brand underline-offset-4 hover:underline">
                booking policy
              </Link>
              , including the 24-hour cancellation notice.
            </span>
          </label>

          <a
            href={agreed ? BOOKING_URL : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!agreed}
            onClick={(e) => !agreed && e.preventDefault()}
            className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-medium transition ${
              agreed ? "bg-brand text-white hover:bg-brand-dark" : "cursor-not-allowed bg-line text-muted"
            }`}
          >
            <Icon name="calendar" className="size-5" /> Pick a date and time
          </a>
          <p className="mt-3 text-center text-xs text-muted">
            Opens our secure scheduler. Choose “{service.name}” there to see live availability.
          </p>
        </section>

        <section className="card p-6 sm:p-8" aria-labelledby="bring">
          <h2 id="bring" className="text-lg font-semibold tracking-tight">What to bring</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-2">
            {checklist.map((c) => (
              <li key={c} className="flex gap-2">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-g-green" /> {c}
              </li>
            ))}
          </ul>
        </section>
      </aside>

      {/* Embedded scheduler */}
      {agreed && (
        <section className="card overflow-hidden lg:col-span-5" aria-label="Live availability">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <p className="font-medium">Live availability</p>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-brand">
              Open in a new tab
            </a>
          </div>
          <iframe
            src={BOOKING_URL}
            title="Book an appointment with Canbec Accounting Services"
            className="h-[760px] w-full border-0"
            loading="lazy"
          />
        </section>
      )}

      <p className="text-center text-sm text-muted lg:col-span-5">
        Prefer to talk? Call <a className="font-medium text-ink" href={business.phoneHref}>{business.phone}</a>, Monday to Friday, 9 AM to 6 PM.
      </p>
    </div>
  );
}
