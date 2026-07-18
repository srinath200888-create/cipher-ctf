"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe,
  Key,
  Code2,
  Search,
  Eye,
  ImageIcon,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionWrapper, SectionHeading, GlassCard } from "@/components/shared/section-wrapper";
import { CHALLENGE_CATEGORIES } from "@/lib/event-config";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Key,
  Code2,
  Search,
  Eye,
  Image: ImageIcon,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}; 

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}; 

const difficultyColor = (d: string) => {
  if (d.includes("Hard")) return "destructive";
  if (d.includes("Moderate")) return "secondary";
  if (d === "Easy") return "success";
  return "default";
};

export function ChallengeCategories() {
  return (
    <SectionWrapper id="challenges">
      <SectionHeading
        subtitle="Challenge Categories"
        title="Six Domains. One Flag."
        description="Each category tests a different facet of cybersecurity. Master them all to claim victory."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {CHALLENGE_CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] || Globe;
          return (
            <motion.div key={cat.id} variants={cardVariants}>
              <GlassCard hover glow className="group h-full p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant={difficultyColor(cat.difficulty) as "default" | "secondary" | "destructive"}>
                    {cat.difficulty}
                  </Badge>
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{cat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}




