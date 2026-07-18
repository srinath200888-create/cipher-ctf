"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Clock, MapPin, Building2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionWrapper, SectionHeading, GlassCard } from "@/components/shared/section-wrapper";
import { EVENT_CONFIG } from "@/lib/event-config";
import { formatTime, cn } from "@/lib/utils";

const details = [
  { icon: Calendar, label: "Date", value: EVENT_CONFIG.date },
  { icon: Clock, label: "Time", value: `${formatTime(EVENT_CONFIG.startTime)} – ${formatTime(EVENT_CONFIG.endTime)}` },
  { icon: MapPin, label: "Venue", value: EVENT_CONFIG.venue },
  { icon: Building2, label: "Organized By", value: EVENT_CONFIG.organizer },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}; 

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}; 

export function EventDetails() {
  return (
    <SectionWrapper id="event" className="bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent">
      <SectionHeading
        subtitle="Event Intel"
        title="Mission Parameters"
        description="Mark your calendar. Here's everything you need to know."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {details.map((d) => (
          <motion.div key={d.label} variants={cardVariants}>
            <GlassCard className="h-full">
              <div className="flex items-center gap-4">
                <d.icon className="h-5 w-5 text-primary shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground font-mono">{d.label}</p>
                  <p className="font-heading font-semibold text-sm sm:text-base truncate">{d.value}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8 text-center"
      >
        <Badge
          variant="outline"
          className={cn(
            "px-5 py-2 text-sm font-mono tracking-wider border-2",
            EVENT_CONFIG.registrationStatus === "open"
              ? "border-green-500/50 text-green-400 bg-green-500/5"
              : "border-red-500/50 text-red-400"
          )}
        >
          <span className="w-2 h-2 rounded-full bg-current mr-2 inline-block animate-pulse" />
          STATUS: {EVENT_CONFIG.registrationStatus.toUpperCase()}
        </Badge>
      </motion.div>
    </SectionWrapper>
  );
}




