import { NextRequest, NextResponse } from "next/server";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "cipher2026";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("admin_token")?.value;
  const authenticated = token === ADMIN_PASSWORD;
  return NextResponse.json({ authenticated });
}
