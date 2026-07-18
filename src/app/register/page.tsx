import { Metadata } from "next";
import { RegistrationForm } from "@/components/register/registration-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Register for Cipher CTF '26 — Sathyabama's premier cybersecurity competition.",
};

export default function RegisterPage() {
  return <RegistrationForm />;
}
