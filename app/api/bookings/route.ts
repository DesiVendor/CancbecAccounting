import { NextResponse } from "next/server";
import { BookingError, available, createBooking } from "@/lib/db";
import { services } from "@/lib/site";

export async function POST(req: Request) {
  if (!available()) return NextResponse.json({ error: "unavailable" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const str = (k: string, max: number) => (typeof body?.[k] === "string" ? (body[k] as string).slice(0, max) : "");

  // Honeypot: real people never fill this hidden field.
  if (str("company", 200)) return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  if (body?.agreed !== true) return NextResponse.json({ error: "policy_not_accepted" }, { status: 400 });

  const service = str("service", 80);
  if (!services.some((s) => s.slug === service)) {
    return NextResponse.json({ error: "invalid_service" }, { status: 400 });
  }
  const startsAt = str("startsAt", 40);
  if (Number.isNaN(Date.parse(startsAt))) return NextResponse.json({ error: "outside_hours" }, { status: 400 });

  try {
    const booking = await createBooking({
      service,
      startsAt: new Date(startsAt).toISOString(),
      name: str("name", 100),
      email: str("email", 200),
      phone: str("phone", 30),
      notes: str("notes", 1000),
    });
    return NextResponse.json({ booking }, { status: 201 });
  } catch (e) {
    const code = e instanceof BookingError ? e.message : "unavailable";
    return NextResponse.json({ error: code }, { status: code === "slot_taken" ? 409 : code === "unavailable" ? 503 : 400 });
  }
}
