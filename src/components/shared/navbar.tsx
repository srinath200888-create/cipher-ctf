"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/event-config";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-blue-500/5"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Cipher CTF Home"
          >
            <Terminal className="h-5 w-5 text-primary" />
            <span className="font-heading font-bold text-lg tracking-tight">
              Cipher<span className="text-primary">_</span>
            </span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="inline-block w-[2px] h-4 bg-primary ml-0.5"
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-surface"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border/40 text-muted-foreground hover:text-foreground hover:border-border text-sm font-medium whitespace-nowrap transition-all outline-none select-none h-7 gap-1 px-2.5"
            >
              <Shield className="h-3 w-3" />
              Admin
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-background hover:bg-muted hover:text-foreground text-sm font-medium whitespace-nowrap transition-all outline-none select-none h-7 gap-1 px-2.5"
            >
              Dashboard
            </Link>
            <Link
              href="/register"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-primary text-primary-foreground hover:bg-primary/80 text-sm font-medium whitespace-nowrap transition-all outline-none select-none h-7 gap-1 px-2.5"
            >
              Register Now
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-foreground/80 hover:text-foreground"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-background/95 backdrop-blur-2xl" onClick={() => setMobileOpen(false)} />
            <nav className="relative flex flex-col items-center justify-center min-h-screen gap-6 px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-2xl font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col gap-3 w-full max-w-xs mt-8"
              >
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border/30 text-muted-foreground hover:text-foreground text-lg font-medium whitespace-nowrap transition-all outline-none select-none h-9 gap-1.5 px-4 py-5 w-full"
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </Link>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border border-primary/30 text-primary hover:bg-muted hover:text-foreground text-lg font-medium whitespace-nowrap transition-all outline-none select-none h-9 gap-1.5 px-4 py-5 w-full"
                >
                  Dashboard
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-primary text-primary-foreground hover:bg-primary/80 text-lg font-medium whitespace-nowrap transition-all outline-none select-none h-9 gap-1.5 px-4 py-5 w-full"
                >
                  Register Now
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
