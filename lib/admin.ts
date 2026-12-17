import "server-only";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "canbec_admin";

export async function getAdminKey(): Promise<string | null> {
  return (await cookies()).get(ADMIN_COOKIE)?.value ?? null;
}
