import { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your Cipher CTF '26 participant dashboard.",
};

export default function DashboardPage() {
  return <Dashboard />;
}
