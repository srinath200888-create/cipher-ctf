"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { RULES } from "@/lib/event-config";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}; 

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4 },
  },
}; 

export function Rules() {
  return (
    <SectionWrapper id="rules">
      <SectionHeading
        subtitle="Engagement Protocol"
        title="The Rules"
        description="Every operator must adhere to the following rules. Violations may result in immediate disqualification."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-2xl mx-auto"
      >
        <div className="rounded-2xl bg-surface/60 backdrop-blur-xl border border-border/40 p-6 sm:p-8">
          <ul className="space-y-4">
            {RULES.map((rule) => (
              <motion.li key={rule.id} variants={itemVariants} className="flex items-start gap-4">
                <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5 text-primary" />
                </span>
                <span className="text-sm sm:text-base text-foreground/80 leading-relaxed">{rule.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}




