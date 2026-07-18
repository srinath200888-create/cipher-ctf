import { prisma } from "./db";
import { generateRegistrationId } from "./utils";
import type { RegistrationFormData } from "./types/cipher";

export type RegistrationRecord = {
  id: string;
  data: RegistrationFormData & { registeredAt: string };
  checkedIn: boolean;
};

type PrismaUser = { name: string; email: string; phone: string | null; college: string | null; department: string | null; year: string | null; section: string | null };
type PrismaTeamMember = { name: string; email: string; phone: string | null };

function toRecord(
  reg: { registrationId: string; participationType: "SOLO" | "TEAM"; teamName: string | null; experienceLevel: "BEGINNER" | "INTERMEDIATE" | "ADVANCED"; areasOfInterest: string[]; status: string; createdAt: Date; user: PrismaUser; teamMembers: PrismaTeamMember[] }
): RegistrationRecord {
  return {
    id: reg.registrationId,
    data: {
      fullName: reg.user.name,
      email: reg.user.email,
      phone: reg.user.phone ?? "",
      college: reg.user.college ?? "",
      department: reg.user.department ?? "",
      year: reg.user.year ?? "",
      section: reg.user.section ?? undefined,
      participationType: reg.participationType === "SOLO" ? "solo" : "team",
      teamName: reg.teamName ?? undefined,
      members: reg.teamMembers.map((m) => ({ name: m.name, email: m.email, phone: m.phone ?? "" })),
      experienceLevel: reg.experienceLevel.toLowerCase() as "beginner" | "intermediate" | "advanced",
      areasOfInterest: reg.areasOfInterest,
      agreeToTerms: true,
      registeredAt: reg.createdAt.toISOString(),
    },
    checkedIn: reg.status === "CHECKED_IN",
  };
}

export async function getAllRegistrations(): Promise<RegistrationRecord[]> {
  const registrations = await prisma.registration.findMany({
    include: { user: true, teamMembers: true },
    orderBy: { createdAt: "desc" },
  });
  return registrations.map(toRecord);
}

export async function getRegistration(id: string): Promise<RegistrationRecord | null> {
  const reg = await prisma.registration.findUnique({
    where: { registrationId: id },
    include: { user: true, teamMembers: true },
  });
  return reg ? toRecord(reg) : null;
}

export async function createRegistration(data: RegistrationFormData & { registeredAt: string }): Promise<RegistrationRecord> {
  const user = await prisma.user.upsert({
    where: { email: data.email },
    create: {
      email: data.email,
      name: data.fullName,
      phone: data.phone,
      college: data.college,
      department: data.department,
      year: data.year,
      section: data.section || null,
    },
    update: {
      name: data.fullName,
      phone: data.phone,
      college: data.college,
      department: data.department,
      year: data.year,
      section: data.section || null,
    },
  });

  const count = await prisma.registration.count();
  const regId = generateRegistrationId("CTF2026", count + 1);

  const reg = await prisma.registration.create({
    data: {
      registrationId: regId,
      userId: user.id,
      participationType: data.participationType === "solo" ? "SOLO" : "TEAM",
      teamName: data.teamName || null,
      experienceLevel: data.experienceLevel.toUpperCase() as "BEGINNER" | "INTERMEDIATE" | "ADVANCED",
      areasOfInterest: data.areasOfInterest,
      status: "CONFIRMED",
      acceptedTerms: true,
      teamMembers:
        data.members && data.members.length > 0
          ? {
              create: data.members.map((m) => ({
                name: m.name,
                email: m.email,
                phone: m.phone || null,
              })),
            }
          : undefined,
    },
    include: { user: true, teamMembers: true },
  });

  return toRecord(reg);
}

export async function toggleCheckIn(id: string): Promise<{ success: boolean; checkedIn?: boolean }> {
  const reg = await prisma.registration.findUnique({ where: { registrationId: id } });
  if (!reg) return { success: false };

  const newStatus = reg.status === "CHECKED_IN" ? "CONFIRMED" : "CHECKED_IN";

  await prisma.registration.update({
    where: { registrationId: id },
    data: { status: newStatus, checkInTime: newStatus === "CHECKED_IN" ? new Date() : null },
  });

  if (newStatus === "CHECKED_IN") {
    await prisma.attendance.upsert({
      where: { registrationId: reg.id },
      create: { registrationId: reg.id },
      update: {},
    });
  } else {
    await prisma.attendance.deleteMany({ where: { registrationId: reg.id } });
  }

  return { success: true, checkedIn: newStatus === "CHECKED_IN" };
}
