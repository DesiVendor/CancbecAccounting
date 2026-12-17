"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDateLong, formatTime } from "@/lib/booking";
import { business, formatPrice } from "@/lib/site";

type Found = { ref: string; service_name: string; price: number; starts_at: string; ends_at: string; status: string };

const messages: Record<string, string> = {
  not_found: "We couldn’t find a booking with that reference and email.",
  too_late: `This appointment is less than 24 hours away, so it can’t be cancelled online. Please call ${business.phone}.`,
  already_cancelled: "This booking was already cancelled.",
  unavailable: "Booking management is temporarily unavailable. Please call us.",
};

export function ManageBooking() {
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [found, setFound] = useState<Found | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);

  async function call(action?: "cancel") {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/bookings/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref, email, action }),
      });
      const j = await r.json();
      if (action === "cancel") {
        if (j.result === "cancelled") {
          setFound(found && { ...found, status: "cancelled" });
          setMsg("Your appointment is cancelled. Thanks for letting us know.");
        } else setMsg(messages[j.result ?? j.error] ?? messages.unavailable);
        setConfirming(false);
      } else if (r.ok) setFound(j.booking);
      else {
        setFound(null);
        setMsg(messages[j.error] ?? messages.unavailable);
      }
    } catch {
      setMsg(messages.unavailable);
    } finally {
      setBusy(false);
    }
  }

  const upcoming = found && found.status === "confirmed" && Date.parse(found.starts_at) > Date.now();

  return (
    <div className="mx-auto max-w-lg">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          call();
        }}
        className="card space-y-4 p-6 sm:p-8"
      >
        <label className="block">
          <span className="text-sm font-medium">Booking reference</span>
          <input value={ref} onChange={(e) => setRef(e.target.value.toUpperCase())} required placeholder="CB-1A2B3C" maxLength={20}
            className="mt-1.5 h-12 w-full rounded-2xl border border-line px-4 font-mono tracking-wider outline-none focus:border-brand focus:ring-4 focus:ring-brand/15" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Email used to book</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} autoComplete="email"
            className="mt-1.5 h-12 w-full rounded-2xl border border-line px-4 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15" />
        </label>
        <button disabled={busy} className="h-12 w-full rounded-full bg-brand font-medium text-white hover:bg-brand-dark disabled:opacity-60">
          {busy && !found ? "Looking up…" : "Find my booking"}
        </button>
      </form>

      {msg && <p className="mt-4 rounded-2xl bg-mist p-4 text-sm" role="status">{msg}</p>}

      {found && (
        <div className="card mt-6 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="font-mono font-semibold tracking-wider text-brand">{found.ref}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${found.status === "confirmed" ? "bg-[#e6f4ea] text-[#137333]" : "bg-[#fce8e6] text-[#a50e0e]"}`}>
              {found.status === "confirmed" ? "Confirmed" : "Cancelled"}
            </span>
          </div>
          <p className="mt-4 text-lg font-semibold tracking-tight">{found.service_name}</p>
          <p className="mt-1 text-muted">{formatDateLong(found.starts_at)}, {formatTime(found.starts_at)} – {formatTime(found.ends_at)}</p>
          <p className="mt-1 text-muted">{formatPrice(found.price)}</p>

          {upcoming && (
            <div className="mt-6 border-t border-line pt-6">
              <p className="text-sm text-muted">
                To reschedule, cancel this booking and <Link href="/book" className="font-medium text-brand">book a new time</Link>. Cancellations need 24 hours’ notice.
              </p>
              {!confirming ? (
                <button onClick={() => setConfirming(true)} className="mt-4 h-11 w-full rounded-full bg-[#fce8e6] font-medium text-[#a50e0e] hover:bg-[#f9d5d1]">
                  Cancel appointment
                </button>
              ) : (
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setConfirming(false)} className="h-11 flex-1 rounded-full bg-mist font-medium">Keep it</button>
                  <button onClick={() => call("cancel")} disabled={busy} className="h-11 flex-1 rounded-full bg-[#d93025] font-medium text-white disabled:opacity-60">
                    {busy ? "Cancelling…" : "Yes, cancel"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
