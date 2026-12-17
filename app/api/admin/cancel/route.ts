import { NextResponse } from "next/server";
import { getAdminKey } from "@/lib/admin";
import { adminCancel } from "@/lib/db";

export async function POST(req: Request) {
  const key = await getAdminKey();
  const form = await req.formData();
  const id = String(form.get("id") ?? "");
  const back = new URL("/admin", req.url);
  if (key && /^[0-9a-f-]{36}$/.test(id)) {
    try {
      await adminCancel(key, id);
    } catch {
      back.searchParams.set("error", "1");
    }
  }
  return NextResponse.redirect(back, 303);
}
