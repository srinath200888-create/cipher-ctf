import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  const authenticated = isAdminRequest(req);
  return NextResponse.json({ authenticated });
}
