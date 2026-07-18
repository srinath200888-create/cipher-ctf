"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, User, Calendar, MapPin, Download, FileText, ExternalLink, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/section-wrapper";
import { EVENT_CONFIG } from "@/lib/event-config";
import { formatTime } from "@/lib/utils";

export function Dashboard() {
  const [regId, setRegId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const stored = localStorage.getItem("cipher_registration_id");
    if (stored) setRegId(stored);

    const target = new Date("2026-07-23T09:30:00+05:30");
    const tick = () => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!regId) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center px-4">
        <GlassCard className="max-w-md w-full text-center p-8">
          <Terminal className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-xl font-bold mb-2">Not Registered</h2>
          <p className="text-sm text-muted-foreground mb-6">
            You haven&apos;t registered for {EVENT_CONFIG.shortName} yet.
          </p>
          <Link href="/register">
            <Button className="w-full">Register Now</Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const cardClass = "p-5";

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-1">
            <Terminal className="h-5 w-5 text-primary" />
            <p className="font-mono text-xs text-primary tracking-wider">OPERATOR DASHBOARD</p>
          </div>
          <h1 className="font-heading text-3xl font-bold">Welcome, Participant</h1>
          <p className="text-muted-foreground text-sm mt-1">Your mission control center.</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          <GlassCard className={`${cardClass} md:col-span-2`}>
            <div className="grid grid-cols-4 gap-4 text-center">
              {[
                { value: timeLeft.days, label: "Days" },
                { value: timeLeft.hours, label: "Hours" },
                { value: timeLeft.minutes, label: "Minutes" },
                { value: timeLeft.seconds, label: "Seconds" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-heading text-3xl sm:text-4xl font-bold text-primary">
                    {String(item.value).padStart(2, "0")}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border/40 text-center">
              <p className="text-sm text-muted-foreground">
                Until event starts on {EVENT_CONFIG.date} at {formatTime(EVENT_CONFIG.startTime)}
              </p>
            </div>
          </GlassCard>

          <GlassCard className={cardClass}>
            <div className="flex items-center gap-3 mb-3">
              <BadgeCheck className="h-5 w-5 text-green-400" />
              <span className="font-heading font-semibold">Status</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Registration</span>
                <span className="text-green-400 font-medium">Confirmed</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Operator ID</span>
                <span className="font-mono text-primary">{regId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Check-In</span>
                <span className="text-muted-foreground">Pending</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className={cardClass}>
            <div className="flex items-center gap-3 mb-3">
              <Calendar className="h-5 w-5 text-primary" />
              <span className="font-heading font-semibold">Event Info</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                <span>{EVENT_CONFIG.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                <span>{EVENT_CONFIG.venue}</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className={cardClass}>
            <div className="flex items-center gap-3 mb-3">
              <User className="h-5 w-5 text-primary" />
              <span className="font-heading font-semibold">Profile</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Team</span>
                <span>Solo Participant</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Department</span>
                <span>CSE</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className={`${cardClass} md:col-span-2`}>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="h-5 w-5 text-primary" />
              <span className="font-heading font-semibold">Documents</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`/api/od-letter?id=${regId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-background hover:bg-muted hover:text-foreground text-sm font-medium whitespace-nowrap transition-all outline-none select-none h-9 gap-1.5 px-4"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Entry Pass
              </a>
              <a
                href={`/api/od-letter?id=${regId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-background hover:bg-muted hover:text-foreground text-sm font-medium whitespace-nowrap transition-all outline-none select-none h-9 gap-1.5 px-4"
              >
                <FileText className="mr-2 h-4 w-4" />
                OD Consent Form
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
