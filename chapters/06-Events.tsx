"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const EVENTS = [
  { label: "Concerts & Live Music",     cap: "5,000" },
  { label: "Fashion & Brand Launches",  cap: "2,500" },
  { label: "Corporate & Conferences",   cap: "8,000" },
  { label: "Experiential Activations",  cap: "Flexible" },
];

export function EventsChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">

      {/* ── Background image (ghost) ──────────────── */}
      <div className="absolute inset-0">
        <Image
          src="/images/events.png"
          alt="Events at American Dream"
          fill
          className="object-cover object-center opacity-20"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-ad-deep" style={{ opacity: 0.7 }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(18,18,26,1) 0%, rgba(18,18,26,0.5) 40%, rgba(18,18,26,1) 100%)" }} />

      {/* ── Content ──────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-14 lg:px-20 pt-20">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted"
        >
          Events & Platform
        </motion.p>

        <div className="grid md:grid-cols-2 gap-10 items-start mb-14">
          <div>
            <div className="overflow-hidden mb-1">
              <motion.h2
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
              >
                America's Premier
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="font-display font-bold text-ad-silver leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
              >
                Event Stage.
              </motion.h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-ad-silver text-base md:text-lg leading-relaxed self-end"
          >
            From Grammy-level concerts to Fortune 500 product launches — 
            the stage where moments become cultural milestones.
          </motion.p>
        </div>

        {/* Event type list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="border-t border-white/[0.06] mb-12"
        >
          {EVENTS.map((e, i) => (
            <div
              key={e.label}
              className="flex items-center justify-between py-5 border-b border-white/[0.06]"
            >
              <div className="flex items-center gap-6">
                <span className="font-mono text-[9px] text-ad-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-base md:text-xl font-bold text-ad-white">{e.label}</span>
              </div>
              <span className="font-mono text-[10px] text-ad-muted">Cap. {e.cap}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center gap-6"
        >
          <a
            href="mailto:events@americandream.com"
            className="group px-8 py-4 bg-ad-white text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-ad-cyan transition-colors duration-500 inline-flex items-center gap-3"
          >
            Contact Events Team
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
          <button
            onClick={onNext}
            className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-silver hover:text-ad-white transition-colors duration-400 flex items-center gap-2"
          >
            Sponsorship <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
