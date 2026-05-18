"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", id: "why", sub: "Scale & Demographics" },
  { label: "Retail", id: "retail", sub: "Luxury · Flagship · F&B" },
  { label: "Entertainment", id: "entertainment", sub: "Attractions & Experiences" },
  { label: "Events", id: "events", sub: "Concerts · Conferences · Activations" },
  { label: "Contact", id: "leasing", sub: "Leasing · Sponsorship · Venues" },
];

export function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 600);
  };

  return (
    <>
      {/* ── Minimal Header Bar ─────────────────────────────── */}
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-[90]",
          "flex items-center justify-between",
          "px-8 md:px-14 py-6 transition-all duration-700",
          scrolled
            ? "bg-ad-black/80 backdrop-blur-xl border-b border-white/[0.04]"
            : "bg-transparent"
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        {/* Wordmark */}
        <button
          onClick={() => scrollTo("hero")}
          className="relative z-[91] group"
          aria-label="American Dream — Home"
        >
          <span className="font-mono text-[11px] font-bold tracking-[0.3em] uppercase text-ad-white group-hover:text-ad-cyan transition-colors duration-500">
            American Dream
          </span>
        </button>

        {/* Menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-[91] flex items-center gap-2.5 group"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={cn(
              "font-mono text-[11px] tracking-[0.25em] uppercase transition-colors duration-500",
              menuOpen ? "text-ad-muted" : "text-ad-silver group-hover:text-ad-white"
            )}
          >
            {menuOpen ? "Close" : "Menu"}
          </span>

          {/* Animated hamburger */}
          <div className="flex flex-col gap-[5px] w-5">
            <motion.span
              className="block h-px bg-current origin-center"
              animate={menuOpen
                ? { rotate: 45, y: 7, backgroundColor: "#8a8a9a" }
                : { rotate: 0, y: 0, backgroundColor: "#f0f0f5" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.span
              className="block h-px bg-current"
              animate={menuOpen
                ? { opacity: 0, scaleX: 0 }
                : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block h-px bg-current origin-center"
              animate={menuOpen
                ? { rotate: -45, y: -7, backgroundColor: "#8a8a9a" }
                : { rotate: 0, y: 0, backgroundColor: "#f0f0f5" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </button>
      </motion.header>

      {/* ── Fullscreen Menu Overlay ─────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[89] bg-ad-black/96 backdrop-blur-2xl flex flex-col justify-center"
          >
            {/* Subtle grid texture */}
            <div
              className="absolute inset-0 opacity-[0.02] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "80px 80px",
              }}
            />

            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-ad-cyan/[0.04] blur-[120px] rounded-full pointer-events-none" />

            <nav className="relative px-10 md:px-20 lg:px-32">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.1 + i * 0.08,
                  }}
                  className="border-b border-white/[0.05] last:border-b-0"
                >
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="group w-full flex items-baseline justify-between py-7 md:py-9"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-[10px] text-ad-muted tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold text-ad-white group-hover:text-ad-cyan transition-colors duration-500 leading-none tracking-tight">
                        {link.label}
                      </span>
                    </div>

                    <span className="hidden md:block font-mono text-xs text-ad-muted group-hover:text-ad-silver transition-colors duration-500 text-right max-w-xs">
                      {link.sub}
                    </span>
                  </button>
                </motion.div>
              ))}
            </nav>

            {/* Bottom contact strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute bottom-10 left-10 md:left-20 lg:left-32 flex gap-8"
            >
              <a
                href="mailto:leasing@americandream.com"
                className="font-mono text-[10px] uppercase tracking-widest text-ad-muted hover:text-ad-white transition-colors duration-300"
              >
                Leasing
              </a>
              <a
                href="mailto:sponsorship@americandream.com"
                className="font-mono text-[10px] uppercase tracking-widest text-ad-muted hover:text-ad-white transition-colors duration-300"
              >
                Sponsorship
              </a>
              <a
                href="mailto:events@americandream.com"
                className="font-mono text-[10px] uppercase tracking-widest text-ad-muted hover:text-ad-white transition-colors duration-300"
              >
                Events
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
