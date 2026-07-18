import { z } from "zod";

const phoneRegex = /^[+]?[\d\s()-]{10,15}$/;

export const registrationSchema = z
  .object({
    fullName: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name is too long"),
    email: z.string().email("Please enter a valid email address"),
    phone: z
      .string()
      .regex(phoneRegex, "Please enter a valid phone number"),
    college: z
      .string()
      .min(2, "College name is required")
      .max(200),
    department: z
      .string()
      .min(2, "Department is required"),
    year: z.string().min(1, "Please select your year"),
    section: z.string().optional(),
    participationType: z.enum(["solo", "team"]),
    teamName: z.string().optional(),
    members: z
      .array(
        z.object({
          name: z.string().min(2, "Member name is required"),
          email: z.string().email("Valid email required"),
          phone: z
            .string()
            .regex(phoneRegex, "Valid phone required")
            .or(z.literal("")),
        })
      )
      .optional(),
    experienceLevel: z.enum(["beginner", "intermediate", "advanced"]),
    areasOfInterest: z
      .array(z.string())
      .min(1, "Select at least one area of interest"),
    agreeToTerms: z.boolean(),
  })
  .refine((data) => data.agreeToTerms === true, {
    message: "You must accept the terms and conditions",
    path: ["agreeToTerms"],
  })
  .refine(
    (data) => {
      if (data.participationType === "team") {
        return data.teamName && data.teamName.length >= 2;
      }
      return true;
    },
    { message: "Team name is required for team participation", path: ["teamName"] }
  )
  .refine(
    (data) => {
      if (data.participationType === "team") {
        return data.members && data.members.length >= 1 && data.members.length <= 3;
      }
      return true;
    },
    { message: "Add 1-3 team members", path: ["members"] }
  );

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

export const experienceLevels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

export const interestOptions = [
  { value: "web", label: "Web Exploitation" },
  { value: "crypto", label: "Cryptography" },
  { value: "reverse", label: "Reverse Engineering" },
  { value: "forensics", label: "Digital Forensics" },
  { value: "osint", label: "OSINT" },
  { value: "stegano", label: "Steganography" },
  { value: "pwn", label: "Binary Exploitation" },
] as const;

export const yearOptions = [
  { value: "1", label: "1st Year" },
  { value: "2", label: "2nd Year" },
  { value: "3", label: "3rd Year" },
  { value: "4", label: "4th Year" },
] as const;
