"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { FAQ } from "@/lib/event-config";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <SectionWrapper id="faq" className="bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent">
      <SectionHeading
        subtitle="FAQ"
        title="Frequently Asked Questions"
        description="Got questions? We've got answers."
      />

      <div className="max-w-2xl mx-auto space-y-2">
        {FAQ.map((item) => (
          <motion.div
            key={item.question}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-xl border border-border/40 bg-surface/30 backdrop-blur-sm overflow-hidden"
          >
            <button
              onClick={() => setOpenId(openId === item.question ? null : item.question)}
              className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-surface/40 transition-colors"
              aria-expanded={openId === item.question}
            >
              <span className="font-heading font-medium text-sm sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200",
                  openId === item.question && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {openId === item.question && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}




