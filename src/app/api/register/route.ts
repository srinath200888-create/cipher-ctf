import { NextRequest, NextResponse } from "next/server";
import { createRegistration, getRegistration } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, college, department, year, section, participationType, teamName, members, experienceLevel, areasOfInterest } = body;

    if (!fullName || !email || !phone || !college) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const record = await createRegistration({
      fullName, email, phone, college, department, year, section,
      participationType, teamName, members, experienceLevel, areasOfInterest,
      agreeToTerms: true,
      registeredAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      registrationId: record.id,
      message: "Registration successful",
      eventDate: "23 July 2026",
      venue: "Web 3.0 Lab",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { success: false, message: "Registration ID required" },
      { status: 400 }
    );
  }

  const reg = await getRegistration(id);
  if (!reg) {
    return NextResponse.json(
      { success: false, message: "Registration not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    registration: reg.data,
    registrationId: reg.id,
  });
}
