"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChapterProps } from "@/lib/chapters";

const PATHS = [
  { id: "luxury",   label: "Luxury",   sqft: "2,000 – 15,000 sq ft",   copy: "Premium street-level positioning within the curated luxury corridor. White-glove onboarding and exclusive adjacencies.",  accent: true },
  { id: "flagship", label: "Flagship", sqft: "5,000 – 30,000+ sq ft",   copy: "Transformative multi-level flagship environments. Anchor positioning with full architectural freedom and co-marketing." },
  { id: "retail",   label: "Retail",   sqft: "1,000 – 8,000 sq ft",    copy: "Strategic inline positions across three retail zones. High footfall, premium adjacencies, targeted demographics." },
  { id: "fb",       label: "F&B",      sqft: "500 – 10,000 sq ft",     copy: "Curated food & beverage positions across food halls, fine dining, and rooftop venue concepts." },
  { id: "popup",    label: "Pop-Up",   sqft: "1 week – 6 months",      copy: "Short-term activations, seasonal concepts, and experiential installations within America's most visited retail destination." },
];

const AVAILABILITY = [
  { zone: "Luxury District",  status: "Limited",   qty: "3 units" },
  { zone: "Flagship Zone A",  status: "Available", qty: "12,000 sq ft" },
  { zone: "Food Hall",        status: "Available", qty: "8 stalls" },
  { zone: "Pop-Up Suites",    status: "Open",      qty: "15 units" },
];

export function LeasingChapter({ onNext }: ChapterProps) {
  const [active, setActive] = useState(0);
  const path = PATHS[active];

  return (
    <div className="relative w-full h-full overflow-y-auto bg-ad-charcoal">
      <div className="min-h-full flex flex-col justify-center px-8 md:px-14 lg:px-20 pt-24 pb-24">

        {/* Label + headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted"
        >
          Leasing
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6 items-end mb-14">
          <div>
            <div className="overflow-hidden mb-1">
              <motion.h2
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
              >
                Your Brand.
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="font-display font-bold text-ad-silver leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
              >
                Our Platform.
              </motion.h2>
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-ad-silver leading-relaxed"
          >
            Tailored leasing paths for every brand category.
            From luxury maisons to experiential pop-ups.
          </motion.p>
        </div>

        {/* Path selector + detail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="grid md:grid-cols-12 gap-0 border-t border-white/[0.06] mb-12"
        >
          {/* Tabs */}
          <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-white/[0.06]">
            {PATHS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className={`w-full text-left py-5 md:pr-8 border-b border-white/[0.05] last:border-0 flex items-center gap-4 transition-all duration-400 ${i === active ? "opacity-100" : "opacity-30 hover:opacity-60"}`}
              >
                <span className="font-mono text-[9px] text-ad-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className={`font-mono text-xs uppercase tracking-[0.15em] ${i === active ? "text-ad-white" : "text-ad-silver"}`}>{p.label}</span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="md:col-span-8 md:col-start-5 pt-8 md:pt-5 md:pl-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className={`mb-3 font-mono text-[10px] uppercase tracking-[0.3em] ${path.accent ? "text-ad-gold" : "text-ad-muted"}`}>
                  {path.sqft}
                </p>
                <h3
                  className="font-display font-bold text-ad-white leading-tight tracking-tight mb-6"
                  style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
                >
                  {path.label} Leasing
                </h3>
                <p className="text-ad-silver leading-relaxed mb-8 max-w-lg">{path.copy}</p>
                <a
                  href="mailto:leasing@americandream.com"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-ad-white text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-ad-cyan transition-colors duration-500"
                >
                  Begin Conversation
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Availability */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.55 }}
        >
          <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.4em] text-ad-muted">Current Availability</p>
          <div className="border-t border-white/[0.06]">
            {AVAILABILITY.map((a) => (
              <div key={a.zone} className="flex items-center justify-between py-4 border-b border-white/[0.05]">
                <span className="text-ad-white text-sm">{a.zone}</span>
                <div className="flex items-center gap-8">
                  <span className="font-mono text-[10px] text-ad-muted">{a.qty}</span>
                  <span className={`font-mono text-[9px] uppercase tracking-[0.2em] ${a.status === "Limited" ? "text-ad-gold" : a.status === "Available" || a.status === "Open" ? "text-emerald-400" : "text-ad-muted"}`}>
                    {a.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer strip */}
        <div className="mt-14 pt-10 border-t border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-ad-muted mb-3">American Dream</p>
            <p className="text-ad-muted text-xs">East Rutherford, NJ 07073 — 10 minutes from Manhattan</p>
          </div>
          <div className="flex gap-8">
            {[
              { l: "Leasing", h: "mailto:leasing@americandream.com" },
              { l: "Sponsorship", h: "mailto:sponsorship@americandream.com" },
              { l: "Events", h: "mailto:events@americandream.com" },
            ].map(({ l, h }) => (
              <a key={l} href={h} className="font-mono text-[9px] uppercase tracking-[0.25em] text-ad-muted hover:text-ad-white transition-colors duration-300">{l}</a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
