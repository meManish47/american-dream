"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChapterConfig } from "@/lib/chapters";

interface ChapterMenuProps {
  open: boolean;
  chapters: ChapterConfig[];
  current: number;
  onNavigate: (i: number) => void;
  onClose: () => void;
}

export function ChapterMenu({ open, chapters, current, onNavigate, onClose }: ChapterMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-40 bg-ad-black/96 backdrop-blur-2xl flex flex-col justify-center"
        >
          {/* Subtle grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.015]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.6) 1px,transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />

          {/* Ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-ad-cyan/[0.03] blur-[150px] rounded-full pointer-events-none" />

          {/* Chapter list */}
          <nav className="relative px-10 md:px-20 lg:px-32">
            {chapters.map((ch, i) => (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.05 + i * 0.055 }}
                className="border-b border-white/[0.05] last:border-b-0"
              >
                <button
                  onClick={() => onNavigate(i)}
                  className={`
                    group w-full flex items-baseline gap-6 md:gap-10 py-5 md:py-6 text-left
                    transition-all duration-400
                    ${i === current ? "opacity-100" : "opacity-30 hover:opacity-80"}
                  `}
                >
                  <span className="font-mono text-[10px] text-ad-muted tabular-nums shrink-0">
                    {String(i).padStart(2, "0")}
                  </span>
                  <span
                    className={`
                      font-display font-bold leading-none tracking-tight transition-colors duration-400
                      ${i === current ? "text-ad-white" : "text-ad-white group-hover:text-ad-cyan"}
                    `}
                    style={{ fontSize: "clamp(1.6rem, 4vw, 3.5rem)" }}
                  >
                    {ch.label}
                  </span>
                  {i === current && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ad-cyan">
                      Current
                    </span>
                  )}
                </button>
              </motion.div>
            ))}
          </nav>

          {/* Contact strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="absolute bottom-8 left-10 md:left-20 lg:left-32 flex gap-8"
          >
            {[
              { label: "Leasing", href: "mailto:leasing@americandream.com" },
              { label: "Sponsorship", href: "mailto:sponsorship@americandream.com" },
              { label: "Events", href: "mailto:events@americandream.com" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={onClose}
                className="font-mono text-[9px] uppercase tracking-[0.3em] text-ad-muted hover:text-ad-white transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
