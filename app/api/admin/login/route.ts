import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/admin";
import { adminList } from "@/lib/db";

export async function POST(req: Request) {
  const form = await req.formData();
  const key = String(form.get("password") ?? "").slice(0, 200);
  const back = new URL("/admin", req.url);
  try {
    await adminList(key, new Date(), new Date(Date.now() + 1000)); // verifies the password
  } catch {
    back.searchParams.set("error", "1");
    return NextResponse.redirect(back, 303);
  }
  const res = NextResponse.redirect(back, 303);
  res.cookies.set(ADMIN_COOKIE, key, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
