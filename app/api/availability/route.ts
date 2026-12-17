import { NextResponse } from "next/server";
import { addDays, isValidDate, montrealInstant, openSlots } from "@/lib/booking";
import { available, getBusy } from "@/lib/db";
import { services } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const date = url.searchParams.get("date") ?? "";
  const service = services.find((s) => s.slug === url.searchParams.get("service"));
  if (!service || !isValidDate(date)) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }
  if (!available()) return NextResponse.json({ error: "unavailable" }, { status: 503 });
  try {
    const from = montrealInstant(date, 0);
    const to = montrealInstant(addDays(date, 1), 0);
    const busy = await getBusy(from, to);
    return NextResponse.json({ date, slots: openSlots(date, service.minutes, busy) });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
