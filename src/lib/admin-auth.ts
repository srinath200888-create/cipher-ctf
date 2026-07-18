import { NextRequest } from "next/server";
import { getAdminPassword } from "./env";

export function isAdminRequest(req: NextRequest): boolean {
  const ADMIN_PASSWORD = getAdminPassword();
  return req.cookies.get("admin_token")?.value === ADMIN_PASSWORD;
}

export function verifyAdmin(req: NextRequest): { authorized: boolean; password: string } {
  const ADMIN_PASSWORD = getAdminPassword();
  return {
    authorized: req.cookies.get("admin_token")?.value === ADMIN_PASSWORD,
    password: ADMIN_PASSWORD,
  };
}
