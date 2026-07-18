"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ShieldAlert, Users, UserCheck, LogOut, Download,
  Search, X, RefreshCw, ChevronDown, ChevronUp, Eye, UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/shared/section-wrapper";
import { EVENT_CONFIG } from "@/lib/event-config";
import { formatDate } from "@/lib/utils";

type Registration = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  year: string;
  section?: string;
  participationType: "solo" | "team";
  teamName?: string;
  members?: { name: string; email: string; phone: string }[];
  experienceLevel: "beginner" | "intermediate" | "advanced";
  areasOfInterest: string[];
  checkedIn: boolean;
  registeredAt: string;
};

type Stats = {
  total: number;
  checkedIn: number;
  solo: number;
  team: number;
};

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Invalid password");
        return;
      }
      onLogin();
    } catch {
      setError("Connection error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#020617]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm"
      >
        <GlassCard className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert className="h-6 w-6 text-primary" />
            <div>
              <h1 className="font-heading text-lg font-bold">Admin Access</h1>
              <p className="text-xs text-muted-foreground font-mono">{EVENT_CONFIG.shortName}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block text-muted-foreground">
                Operator Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="font-mono"
                autoFocus
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 font-mono">{error}</p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Authenticating..." : "Authenticate"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground/60 text-center mt-6 font-mono">
            Authorized operators only
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color }: { label: string; value: number; icon: typeof Users; color: string }) {
  return (
    <GlassCard className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-mono">{label}</p>
          <p className="font-heading text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className={`p-2.5 rounded-lg ${color}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </GlassCard>
  );
}

function DetailModal({ reg, onClose }: { reg: Registration; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-surface border border-border rounded-xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-bold text-lg">Registration Details</h3>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground font-mono text-xs mb-0.5">Registration ID</p>
              <p className="font-medium font-mono text-primary">{reg.id}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-mono text-xs mb-0.5">Status</p>
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full ${reg.checkedIn ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"}`}>
                {reg.checkedIn ? "Checked In" : "Pending"}
              </span>
            </div>
          </div>

          <Separator />
          <Section title="Personal Info">
            <Row label="Name" value={reg.fullName} />
            <Row label="Email" value={reg.email} />
            <Row label="Phone" value={reg.phone} />
          </Section>

          <Separator />
          <Section title="Academic Info">
            <Row label="College" value={reg.college} />
            <Row label="Department" value={reg.department} />
            <Row label="Year" value={`Year ${reg.year}`} />
            {reg.section && <Row label="Section" value={reg.section} />}
          </Section>

          <Separator />
          <Section title="Participation">
            <Row label="Type" value={reg.participationType === "solo" ? "Solo" : "Team"} />
            {reg.teamName && <Row label="Team Name" value={reg.teamName} />}
            <Row label="Experience" value={reg.experienceLevel} />
            <Row label="Interests" value={reg.areasOfInterest.join(", ")} />
          </Section>

          {reg.members && reg.members.length > 0 && (
            <>
              <Separator />
              <Section title={`Team Members (${reg.members.length})`}>
                {reg.members.map((m, i) => (
                  <div key={i} className="text-xs text-muted-foreground">
                    {m.name} — {m.email} {m.phone && `— ${m.phone}`}
                  </div>
                ))}
              </Section>
            </>
          )}

          <Separator />
          <Row label="Registered At" value={formatDate(reg.registeredAt)} />
        </div>
      </motion.div>
    </div>
  );
}

function Separator() {
  return <div className="h-px bg-border/60" />;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground mb-2 font-mono">{title}</p>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right max-w-[60%] truncate">{value}</span>
    </div>
  );
}

export function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, checkedIn: 0, solo: 0, team: 0 });
  const [search, setSearch] = useState("");
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);
  const [sortField, setSortField] = useState<"fullName" | "registeredAt" | "checkedIn">("registeredAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/verify");
      const data = await res.json();
      setAuthenticated(data.authenticated);
    } catch {
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRegistrations = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/registrations");
      const data = await res.json();
      if (data.success) {
        setRegistrations(data.registrations);
        setStats(data.stats);
      }
    } catch {
      console.error("Failed to fetch registrations");
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (authenticated) {
      fetchRegistrations();
    }
  }, [authenticated, fetchRegistrations]);

  const handleLogin = () => {
    setAuthenticated(true);
    fetchRegistrations();
  };

  const handleLogout = async () => {
    document.cookie = "admin_token=; path=/; max-age=0";
    setAuthenticated(false);
    setRegistrations([]);
  };

  const handleToggleCheckIn = async (id: string) => {
    setTogglingId(id);
    try {
      const res = await fetch("/api/admin/check-in", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setRegistrations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, checkedIn: data.checkedIn } : r))
        );
        setStats((prev) => ({
          ...prev,
          checkedIn: prev.checkedIn + (data.checkedIn ? 1 : -1),
        }));
      }
    } catch {
      console.error("Failed to toggle check-in");
    } finally {
      setTogglingId(null);
    }
  };

  const handleExportCSV = () => {
    window.open("/api/admin/registrations?format=csv", "_blank");
  };

  const filtered = registrations
    .filter(
      (r) =>
        r.fullName.toLowerCase().includes(search.toLowerCase()) ||
        r.email.toLowerCase().includes(search.toLowerCase()) ||
        r.id.toLowerCase().includes(search.toLowerCase()) ||
        r.college.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      const cmp = typeof aVal === "string" ? aVal.localeCompare(bVal as string) : Number(aVal) - Number(bVal);
      return sortDir === "asc" ? cmp : -cmp;
    });

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617]">
        <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
          <RefreshCw className="h-4 w-4 animate-spin" />
          Verifying access...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const SortIcon = ({ field }: { field: typeof sortField }) => {
    if (sortField !== field) return null;
    return sortDir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />;
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <ShieldAlert className="h-5 w-5 text-primary" />
                <p className="font-mono text-xs text-primary tracking-wider">ADMIN OPERATOR</p>
              </div>
              <h1 className="font-heading text-3xl font-bold">Command Center</h1>
              <p className="text-muted-foreground text-sm mt-1">
                {EVENT_CONFIG.shortName} — {EVENT_CONFIG.date}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={handleExportCSV}>
                <Download className="h-4 w-4 mr-1.5" />
                Export CSV
              </Button>
              <Button variant="outline" size="sm" onClick={() => { fetchRegistrations(); }}>
                <RefreshCw className="h-4 w-4 mr-1.5" />
                Refresh
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground">
                <LogOut className="h-4 w-4 mr-1.5" />
                Exit
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4 grid-cols-2 sm:grid-cols-4 mb-8">
          <StatCard label="TOTAL REGISTRATIONS" value={stats.total} icon={Users} color="bg-blue-500/10 text-blue-400" />
          <StatCard label="CHECKED IN" value={stats.checkedIn} icon={UserCheck} color="bg-green-500/10 text-green-400" />
          <StatCard label="SOLO" value={stats.solo} icon={UserPlus} color="bg-purple-500/10 text-purple-400" />
          <StatCard label="TEAMS" value={stats.team} icon={Users} color="bg-orange-500/10 text-orange-400" />
        </div>

        <GlassCard className="overflow-hidden">
          <div className="p-4 border-b border-border/40">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, ID, college..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 font-mono text-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40">
                  <th className="text-left p-3 font-mono text-xs text-muted-foreground font-medium cursor-pointer select-none" onClick={() => toggleSort("fullName")}>
                    <div className="flex items-center gap-1">
                      Name <SortIcon field="fullName" />
                    </div>
                  </th>
                  <th className="text-left p-3 font-mono text-xs text-muted-foreground font-medium hidden md:table-cell">Email</th>
                  <th className="text-left p-3 font-mono text-xs text-muted-foreground font-medium hidden lg:table-cell">College</th>
                  <th className="text-center p-3 font-mono text-xs text-muted-foreground font-medium hidden sm:table-cell">Type</th>
                  <th className="text-center p-3 font-mono text-xs text-muted-foreground font-medium cursor-pointer select-none" onClick={() => toggleSort("checkedIn")}>
                    <div className="flex items-center justify-center gap-1">
                      Check-In <SortIcon field="checkedIn" />
                    </div>
                  </th>
                  <th className="text-right p-3 font-mono text-xs text-muted-foreground font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted-foreground text-sm">
                      {search ? "No registrations match your search." : "No registrations yet."}
                    </td>
                  </tr>
                )}
                {filtered.map((reg) => (
                  <tr key={reg.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors">
                    <td className="p-3">
                      <div>
                        <p className="font-medium text-sm">{reg.fullName}</p>
                        <p className="font-mono text-xs text-primary">{reg.id}</p>
                      </div>
                    </td>
                    <td className="p-3 text-muted-foreground text-xs hidden md:table-cell">{reg.email}</td>
                    <td className="p-3 text-muted-foreground text-xs hidden lg:table-cell max-w-[200px] truncate">{reg.college}</td>
                    <td className="p-3 text-center hidden sm:table-cell">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${reg.participationType === "solo" ? "bg-purple-500/10 text-purple-400" : "bg-orange-500/10 text-orange-400"}`}>
                        {reg.participationType === "solo" ? "Solo" : "Team"}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleToggleCheckIn(reg.id)}
                        disabled={togglingId === reg.id}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border transition-all ${reg.checkedIn ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"} hover:opacity-80 disabled:opacity-50`}
                      >
                        {togglingId === reg.id ? (
                          <RefreshCw className="h-3 w-3 animate-spin" />
                        ) : (
                          <UserCheck className="h-3 w-3" />
                        )}
                        {reg.checkedIn ? "Done" : "Mark"}
                      </button>
                    </td>
                    <td className="p-3 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setSelectedReg(reg)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono">{filtered.length} of {registrations.length} registrations</span>
            <span className="font-mono">{stats.checkedIn} checked in</span>
          </div>
        </GlassCard>
      </div>

      {selectedReg && (
        <DetailModal reg={selectedReg} onClose={() => setSelectedReg(null)} />
      )}
    </div>
  );
}
