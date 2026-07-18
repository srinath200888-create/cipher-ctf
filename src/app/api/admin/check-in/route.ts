import { NextRequest, NextResponse } from "next/server";
import { toggleCheckIn } from "@/lib/store";
import { isAdminRequest } from "@/lib/admin-auth";

export async function PATCH(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Registration ID required" },
        { status: 400 }
      );
    }

    const result = await toggleCheckIn(id);
    if (!result.success) {
      return NextResponse.json(
        { success: false, message: "Registration not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, checkedIn: result.checkedIn });
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
