"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

export function LuxuryChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">

      {/* ── Full-bleed editorial image ───────────── */}
      <div className="absolute inset-0">
        <Image
          src="/images/luxury.png"
          alt="The Luxury District at American Dream"
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
      </div>

      {/* ── Overlays ─────────────────────────────── */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,7,1) 0%, rgba(5,5,7,0.3) 40%, rgba(5,5,7,0.1) 70%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,5,7,0.85) 0%, transparent 60%)" }} />

      {/* ── Content ──────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-14 lg:px-20 pb-24">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted"
        >
          The Luxury District
        </motion.p>

        <div className="overflow-hidden mb-2">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            Fashion at
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-2">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
            className="font-display font-bold italic text-ad-gold leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            Destination
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-12">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            Scale.
          </motion.h2>
        </div>

        {/* Metrics strip + CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="flex gap-10 md:gap-16">
            {[
              { v: "$95K+", l: "Avg. HHI" },
              { v: "28%",   l: "International Visitors" },
              { v: "74%",   l: "Repeat Visitors" },
            ].map(({ v, l }) => (
              <div key={l}>
                <p className="font-mono text-xl md:text-2xl font-bold text-ad-white">{v}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-ad-muted">{l}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a href="mailto:leasing@americandream.com" className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-gold hover:text-ad-gold-light transition-colors duration-400 flex items-center gap-2">
              Luxury Leasing <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            <button onClick={onNext} className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-silver hover:text-ad-white transition-colors duration-400 flex items-center gap-2">
              Dining <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
