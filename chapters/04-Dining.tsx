"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

export function DiningChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">

      {/* ── Full-bleed image ──────────────────────── */}
      <div className="absolute inset-0">
        <Image
          src="/images/dining.png"
          alt="Dining at American Dream"
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
      </div>

      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(14,14,18,0.97) 0%, rgba(14,14,18,0.3) 40%, transparent 65%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(14,14,18,0.8) 0%, transparent 60%)" }} />

      {/* ── Content ──────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-14 lg:px-20 pb-24">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted"
        >
          Dining & Lifestyle
        </motion.p>

        <div className="overflow-hidden mb-2">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            Culture
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-12">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="font-display font-bold text-ad-silver leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            on the Plate.
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <p className="text-ad-silver text-base md:text-lg leading-relaxed max-w-md">
            From chef's table experiences to a 40-vendor global food hall.
            Rooftop cocktail bars with Manhattan skyline views.
            Nightlife programming and late-night dining concepts.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex gap-8">
              {[{ v: "100+", l: "F&B Concepts" }, { v: "2", l: "Rooftop Venues" }].map(({ v, l }) => (
                <div key={l}>
                  <p className="font-mono text-2xl font-bold text-ad-white">{v}</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-ad-muted">{l}</p>
                </div>
              ))}
            </div>
            <button onClick={onNext} className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-silver hover:text-ad-white transition-colors duration-400 flex items-center gap-2">
              Entertainment <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
