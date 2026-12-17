import { NextResponse } from "next/server";
import { available, cancelBooking, lookupBooking } from "@/lib/db";

export async function POST(req: Request) {
  if (!available()) return NextResponse.json({ error: "unavailable" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { ref?: unknown; email?: unknown; action?: unknown } | null;
  const ref = typeof body?.ref === "string" ? body.ref.slice(0, 20) : "";
  const email = typeof body?.email === "string" ? body.email.slice(0, 200) : "";
  if (!ref || !email) return NextResponse.json({ error: "not_found" }, { status: 404 });
  try {
    if (body?.action === "cancel") {
      const result = await cancelBooking(ref, email);
      return NextResponse.json({ result }, { status: result === "cancelled" ? 200 : 400 });
    }
    const booking = await lookupBooking(ref, email);
    if (!booking) return NextResponse.json({ error: "not_found" }, { status: 404 });
    return NextResponse.json({ booking });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
