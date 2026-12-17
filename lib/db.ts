import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import { services } from "./site";
import type { Busy } from "./booking";

// Talks to Supabase through its REST API, calling only the canbec_* database
// functions. The key is read on the server and never sent to the browser.
const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_KEY;

export const dbConfigured = Boolean(URL_ && KEY);
// Without a database, local development uses an in-memory store.
// In production, booking is switched off instead.
const useMemory = !dbConfigured && process.env.NODE_ENV !== "production";

export class BookingError extends Error {}

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
  if (!dbConfigured) throw new BookingError("unavailable");
  const res = await fetch(`${URL_}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: KEY!, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string };
    const code = body.message ?? "";
    throw new BookingError(/^[a-z_]+$/.test(code) ? code : "unavailable");
  }
  return res.json() as Promise<T>;
}

// ---------- in-memory store for local development ----------
type Row = {
  id: string; ref: string; service_slug: string; service_name: string; price: number;
  starts_at: string; ends_at: string; name: string; email: string; phone: string;
  notes: string | null; status: "confirmed" | "cancelled"; created_at: string; cancelled_at: string | null;
};
const g = globalThis as unknown as { __canbecMem?: Row[] };
const mem = (g.__canbecMem ??= []);
const DEV_ADMIN_KEY = "dev";

export type Created = { ref: string; starts_at: string; ends_at: string; service_name: string; price: number };
export type AdminRow = Row;

export function available() {
  return dbConfigured || useMemory;
}

export async function getBusy(from: Date, to: Date): Promise<Busy[]> {
  if (useMemory) {
    return mem
      .filter((r) => r.status === "confirmed" && Date.parse(r.starts_at) < to.getTime() && Date.parse(r.ends_at) > from.getTime())
      .map(({ starts_at, ends_at }) => ({ starts_at, ends_at }));
  }
  return rpc<Busy[]>("canbec_busy", { p_from: from.toISOString(), p_to: to.toISOString() });
}

export async function createBooking(input: {
  service: string; startsAt: string; name: string; email: string; phone: string; notes: string;
}): Promise<Created> {
  if (useMemory) {
    const s = services.find((x) => x.slug === input.service);
    if (!s) throw new BookingError("invalid_service");
    const start = Date.parse(input.startsAt);
    const end = start + s.minutes * 60000;
    const email = input.email.trim().toLowerCase();
    if (mem.some((r) => r.status === "confirmed" && start < Date.parse(r.ends_at) && end > Date.parse(r.starts_at))) {
      throw new BookingError("slot_taken");
    }
    const row: Row = {
      id: randomUUID(), ref: "CB-" + randomBytes(3).toString("hex").toUpperCase(),
      service_slug: s.slug, service_name: s.name, price: s.price,
      starts_at: new Date(start).toISOString(), ends_at: new Date(end).toISOString(),
      name: input.name.trim(), email, phone: input.phone.trim(), notes: input.notes.trim() || null,
      status: "confirmed", created_at: new Date().toISOString(), cancelled_at: null,
    };
    mem.push(row);
    return { ref: row.ref, starts_at: row.starts_at, ends_at: row.ends_at, service_name: row.service_name, price: row.price };
  }
  const rows = await rpc<Created[]>("canbec_create_booking", {
    p_service: input.service, p_starts_at: input.startsAt, p_name: input.name,
    p_email: input.email, p_phone: input.phone, p_notes: input.notes,
  });
  return rows[0];
}

export type Lookup = { ref: string; service_name: string; price: number; starts_at: string; ends_at: string; status: string };

export async function lookupBooking(ref: string, email: string): Promise<Lookup | null> {
  if (useMemory) {
    const r = mem.find((x) => x.ref === ref.trim().toUpperCase() && x.email === email.trim().toLowerCase());
    return r ? { ref: r.ref, service_name: r.service_name, price: r.price, starts_at: r.starts_at, ends_at: r.ends_at, status: r.status } : null;
  }
  const rows = await rpc<Lookup[]>("canbec_lookup_booking", { p_ref: ref, p_email: email });
  return rows[0] ?? null;
}

export async function cancelBooking(ref: string, email: string): Promise<string> {
  if (useMemory) {
    const r = mem.find((x) => x.ref === ref.trim().toUpperCase() && x.email === email.trim().toLowerCase());
    if (!r) return "not_found";
    if (r.status === "cancelled") return "already_cancelled";
    if (Date.parse(r.starts_at) < Date.now() + 86400000) return "too_late";
    r.status = "cancelled";
    r.cancelled_at = new Date().toISOString();
    return "cancelled";
  }
  return rpc<string>("canbec_cancel_booking", { p_ref: ref, p_email: email });
}

export async function adminList(key: string, from: Date, to: Date): Promise<AdminRow[]> {
  if (useMemory) {
    if (key !== DEV_ADMIN_KEY) throw new BookingError("unauthorized");
    return mem
      .filter((r) => Date.parse(r.starts_at) >= from.getTime() && Date.parse(r.starts_at) < to.getTime())
      .sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  }
  return rpc<AdminRow[]>("canbec_admin_list", { p_key: key, p_from: from.toISOString(), p_to: to.toISOString() });
}

export async function adminCancel(key: string, id: string): Promise<string> {
  if (useMemory) {
    if (key !== DEV_ADMIN_KEY) throw new BookingError("unauthorized");
    const r = mem.find((x) => x.id === id && x.status === "confirmed");
    if (!r) return "not_found";
    r.status = "cancelled";
    r.cancelled_at = new Date().toISOString();
    return "cancelled";
  }
  return rpc<string>("canbec_admin_cancel", { p_key: key, p_id: id });
}
