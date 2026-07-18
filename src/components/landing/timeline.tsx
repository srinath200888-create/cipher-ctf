"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Circle, Dot } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { TIMELINE } from "@/lib/event-config";
import { cn } from "@/lib/utils";

const iconMap: Record<string, typeof CheckCircle2> = {
  done: CheckCircle2,
  active: Dot,
  upcoming: Circle,
};

export function Timeline() {
  return (
    <SectionWrapper id="timeline" className="bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent">
      <SectionHeading
        subtitle="Timeline"
        title="Operation Schedule"
        description="The clock is ticking. Here's when each phase goes live."
      />

      <div className="relative max-w-2xl mx-auto mt-8">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-border/20" aria-hidden="true" />

        <div className="space-y-8">
          {TIMELINE.map((event, i) => (
            <TimelineItem key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function TimelineItem({
  event,
  index,
}: {
  event: (typeof TIMELINE)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative flex items-start gap-6 pl-10"
    >
      <div
        className={cn(
          "absolute left-0 top-1 w-[30px] h-[30px] rounded-full border-2 flex items-center justify-center bg-background",
          event.status === "done"
            ? "border-primary bg-primary/10"
            : event.status === "active"
            ? "border-primary bg-primary/20"
            : "border-border"
        )}
      >
        {event.status === "active" ? (
          <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
        ) : (
          <Dot
            className={cn(
              "h-5 w-5",
              event.status === "done" ? "text-primary" : "text-muted-foreground"
            )}
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs text-primary font-mono tracking-wider mb-1">{event.date}</p>
        <h3 className="font-heading font-semibold text-base sm:text-lg">
          {event.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
}
