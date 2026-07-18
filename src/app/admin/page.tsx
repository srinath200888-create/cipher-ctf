import { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin",
  description: "Cipher CTF '26 admin dashboard.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
