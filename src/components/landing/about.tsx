"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Users, Trophy, Target, Lock, Zap } from "lucide-react";
import { SectionWrapper, SectionHeading, GlassCard } from "@/components/shared/section-wrapper";

const cards = [
  {
    icon: Shield,
    title: "What is CTF?",
    description:
      "Capture The Flag is a cybersecurity competition where participants solve challenges across categories like web exploitation, cryptography, and reverse engineering. Each solved challenge reveals a hidden flag worth points.",
  },
  {
    icon: Users,
    title: "Who Can Join?",
    description:
      "Open to all Sathyabama students across all departments and years. No prior cybersecurity experience is required — beginners are welcome and challenges cater to all skill levels.",
  },
  {
    icon: Trophy,
    title: "Why Participate?",
    description:
      "Build real-world security skills, earn participation certificates, network with like-minded peers, and compete for prizes. Top performers get recognized at the university level.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function About() {
  return (
    <SectionWrapper id="about" className="bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent">
      <SectionHeading
        subtitle="Mission Brief"
        title="What is Cipher CTF?"
        description="Cipher CTF is Sathyabama's flagship cybersecurity competition designed to challenge students with real-world security scenarios."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8"
      >
        {cards.map((card) => (
          <motion.div key={card.title} variants={cardVariants}>
            <GlassCard hover glow className="h-full flex flex-col items-center text-center p-8">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                <card.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-3">{card.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}


