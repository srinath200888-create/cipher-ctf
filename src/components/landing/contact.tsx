"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Users } from "lucide-react";
import { SectionWrapper, SectionHeading, GlassCard } from "@/components/shared/section-wrapper";
import { STUDENT_COORDINATORS, EVENT_CONFIG } from "@/lib/event-config";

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

function CoordinatorCard({
  person,
  index,
}: {
  person: (typeof STUDENT_COORDINATORS)[number];
  index: number;
}) {
  return (
    <motion.div variants={cardVariants}>
      <GlassCard hover glow className="h-full p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <span className="font-heading font-bold text-lg text-primary">
              {person.name.split(" ").filter(Boolean).map((n) => n[0]).slice(0, 2).join("")}
            </span>
          </div>
          <div className="min-w-0">
            <h3 className="font-heading font-semibold text-sm sm:text-base truncate">{person.name}</h3>
            <p className="text-xs text-primary font-mono mt-0.5">{person.role}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{person.department}</p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">{person.year}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href={`tel:${person.phone}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-3 w-3" />
                {person.phone}
              </a>
              {person.email && (
                <a href={`mailto:${person.email}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-3 w-3" />
                  Email
                </a>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <SectionHeading
        subtitle="Mission Control"
        title="Contact Us"
        description="Have questions? Reach out to our coordinators."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="space-y-12"
      >
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Users className="h-5 w-5 text-primary" />
            <h3 className="font-heading font-semibold text-lg">Student Coordinators</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {STUDENT_COORDINATORS.map((person, i) => (
              <CoordinatorCard key={person.id} person={person} index={i} />
            ))}
          </div>
        </div>

        <GlassCard className="overflow-hidden p-0">
          <div className="p-6 sm:p-8">
            <h3 className="font-heading font-semibold text-lg mb-1">Visit Us</h3>
            <p className="text-sm text-muted-foreground mb-2">{EVENT_CONFIG.venue}</p>
            <p className="text-xs text-muted-foreground">{EVENT_CONFIG.instituteAddress}</p>
          </div>
          <div className="h-[200px] sm:h-[250px] w-full bg-surface">
            <iframe
              title="Event Location"
              src={EVENT_CONFIG.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </GlassCard>
      </motion.div>
    </SectionWrapper>
  );
}
