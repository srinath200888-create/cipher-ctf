import { NextRequest, NextResponse } from "next/server";
import { getAllRegistrations } from "@/lib/store";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "cipher2026";

function isAdmin(req: NextRequest): boolean {
  return req.cookies.get("admin_token")?.value === ADMIN_PASSWORD;
}

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const format = req.nextUrl.searchParams.get("format");

  if (format === "csv") {
    const registrations = await getAllRegistrations();
    const headers = [
      "Registration ID", "Full Name", "Email", "Phone", "College",
      "Department", "Year", "Section", "Type", "Team Name",
      "Members", "Experience", "Interests", "Checked In", "Registered At",
    ];

    const rows = registrations.map((r) => [
      r.id,
      r.data.fullName,
      r.data.email,
      r.data.phone,
      `"${r.data.college}"`,
      r.data.department,
      `Year ${r.data.year}`,
      r.data.section || "",
      r.data.participationType,
      r.data.teamName || "",
      r.data.members?.map((m) => `${m.name} (${m.email})`).join("; ") || "",
      r.data.experienceLevel,
      r.data.areasOfInterest.join("; "),
      r.checkedIn ? "Yes" : "No",
      r.data.registeredAt,
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=cipher-ctf-registrations.csv",
      },
    });
  }

  const registrations = await getAllRegistrations();
  const total = registrations.length;
  const checkedIn = registrations.filter((r) => r.checkedIn).length;
  const solo = registrations.filter((r) => r.data.participationType === "solo").length;
  const team = registrations.filter((r) => r.data.participationType === "team").length;

  return NextResponse.json({
    success: true,
    stats: { total, checkedIn, solo, team },
    registrations: registrations.map((r) => ({
      id: r.id,
      fullName: r.data.fullName,
      email: r.data.email,
      phone: r.data.phone,
      college: r.data.college,
      department: r.data.department,
      year: r.data.year,
      section: r.data.section,
      participationType: r.data.participationType,
      teamName: r.data.teamName,
      members: r.data.members,
      experienceLevel: r.data.experienceLevel,
      areasOfInterest: r.data.areasOfInterest,
      checkedIn: r.checkedIn,
      registeredAt: r.data.registeredAt,
    })),
  });
}
