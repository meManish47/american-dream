"use client";

import { motion } from "framer-motion";
import { ChapterConfig } from "@/lib/chapters";

interface TopNavProps {
  chapters: ChapterConfig[];
  current: number;
  onNavigate: (i: number) => void;
}

export function TopNav({ chapters, current, onNavigate }: TopNavProps) {
  // Only show nav links for chapters 1-6 (skip intro)
  const navItems = chapters.slice(1);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between"
      style={{
        height: "52px",
        padding: "0 2.5rem",
        background: "rgba(5,5,7,0.72)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* ── Wordmark ───────────────────────────────── */}
      <button
        onClick={() => onNavigate(0)}
        className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-ad-white hover:text-ad-cyan transition-colors duration-400"
        aria-label="American Dream — Home"
      >
        AD
      </button>

      {/* ── Center links — Apple/Nike style ────────── */}
      <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
        {navItems.map((ch, i) => {
          const idx = i + 1;
          const isActive = current === idx;
          return (
            <button
              key={ch.id}
              onClick={() => onNavigate(idx)}
              className="relative font-mono text-[11px] tracking-[0.06em] transition-colors duration-300"
              style={{ color: isActive ? "#f0f0f5" : "#6a6a7a" }}
            >
              {ch.navLabel}
              {isActive && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute -bottom-[18px] left-0 right-0 h-px bg-ad-cyan"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* ── Right CTA ──────────────────────────────── */}
      <a
        href="mailto:leasing@americandream.com"
        className="hidden md:flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-ad-silver hover:text-ad-white transition-colors duration-300"
      >
        Enquire
        <span className="text-ad-cyan">↗</span>
      </a>

      {/* ── Mobile: just chapter count ─────────────── */}
      <span className="md:hidden font-mono text-[10px] text-ad-muted tabular-nums">
        {String(current).padStart(2, "0")} / {String(chapters.length - 1).padStart(2, "0")}
      </span>
    </header>
  );
}
