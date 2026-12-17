import type { Metadata } from "next";
import { getAdminKey } from "@/lib/admin";
import { formatDateLong, formatTime, montrealInstant, montrealToday, addDays } from "@/lib/booking";
import { adminList, available, type AdminRow } from "@/lib/db";
import { formatPrice } from "@/lib/site";
import { LogoutButton } from "@/components/LogoutButton";

export const metadata: Metadata = { title: "Staff: appointments", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string; past?: string }> }) {
  const sp = await searchParams;
  const key = await getAdminKey();
  let rows: AdminRow[] | null = null;
  const showPast = sp.past === "1";
  if (key && available()) {
    const today = montrealToday();
    const from = montrealInstant(showPast ? addDays(today, -30) : today, 0);
    const to = montrealInstant(showPast ? today : addDays(today, 61), 0);
    rows = await adminList(key, from, to).catch(() => null);
  }

  if (!rows) {
    return (
      <section className="px-5 pb-32 pt-36">
        <form action="/api/admin/login" method="post" className="card mx-auto max-w-sm space-y-4 p-8">
          <h1 className="text-2xl font-semibold tracking-tight">Staff sign-in</h1>
          <p className="text-sm text-muted">See and manage booked appointments.</p>
          {!available() && <p className="rounded-xl bg-[#fce8e6] p-3 text-sm text-[#a50e0e]">The booking database isn’t connected yet.</p>}
          {sp.error && <p className="rounded-xl bg-[#fce8e6] p-3 text-sm text-[#a50e0e]">That password didn’t work.</p>}
          <label className="block">
            <span className="text-sm font-medium">Password</span>
            <input name="password" type="password" required autoComplete="current-password"
              className="mt-1.5 h-12 w-full rounded-2xl border border-line px-4 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15" />
          </label>
          <button className="h-12 w-full rounded-full bg-brand font-medium text-white hover:bg-brand-dark">Sign in</button>
        </form>
      </section>
    );
  }

  const confirmed = rows.filter((r) => r.status === "confirmed");
  const groups = new Map<string, AdminRow[]>();
  for (const r of rows) {
    const d = formatDateLong(r.starts_at);
    groups.set(d, [...(groups.get(d) ?? []), r]);
  }

  return (
    <section className="px-5 pb-24 pt-28">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Appointments</h1>
            <p className="mt-1 text-muted">
              {showPast ? "Last 30 days" : "Next 60 days"} · {confirmed.length} confirmed ·{" "}
              {formatPrice(confirmed.reduce((s, r) => s + r.price, 0))} booked
            </p>
          </div>
          <div className="flex gap-2">
            <a href={showPast ? "/admin" : "/admin?past=1"} className="rounded-full bg-mist px-4 py-2 text-sm font-medium hover:bg-line">
              {showPast ? "Show upcoming" : "Show past"}
            </a>
            <LogoutButton />
          </div>
        </div>
        {sp.error && <p className="mt-4 rounded-xl bg-[#fce8e6] p-3 text-sm text-[#a50e0e]">That action didn’t go through. Please try again.</p>}

        {rows.length === 0 && <p className="card mt-8 p-8 text-center text-muted">No appointments in this period.</p>}

        <div className="mt-8 space-y-8">
          {[...groups.entries()].map(([day, list]) => (
            <div key={day}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">{day}</h2>
              <div className="card divide-y divide-line">
                {list.map((r) => (
                  <div key={r.id} className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center ${r.status === "cancelled" ? "opacity-50" : ""}`}>
                    <div className="w-32 shrink-0">
                      <p className="font-semibold">{formatTime(r.starts_at)}</p>
                      <p className="text-xs text-muted">to {formatTime(r.ends_at)}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{r.name} <span className="font-mono text-xs text-muted">{r.ref}</span></p>
                      <p className="text-sm text-muted">{r.service_name} · {formatPrice(r.price)}</p>
                      <p className="text-sm">
                        <a className="text-brand" href={`mailto:${r.email}`}>{r.email}</a> · <a className="text-brand" href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{r.phone}</a>
                      </p>
                      {r.notes && <p className="mt-1 rounded-xl bg-mist px-3 py-2 text-sm text-ink-2">{r.notes}</p>}
                    </div>
                    {r.status === "confirmed" ? (
                      <form action="/api/admin/cancel" method="post">
                        <input type="hidden" name="id" value={r.id} />
                        <button className="rounded-full bg-[#fce8e6] px-4 py-2 text-sm font-medium text-[#a50e0e] hover:bg-[#f9d5d1]">Cancel</button>
                      </form>
                    ) : (
                      <span className="text-sm font-medium text-[#a50e0e]">Cancelled</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
