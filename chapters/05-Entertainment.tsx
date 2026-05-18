"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const ATTRACTIONS = [
  { label: "Nickelodeon Universe® Theme Park", cap: "15,000 daily" },
  { label: "DreamWorks Water Park",            cap: "5,000 daily" },
  { label: "SEA LIFE Aquarium",               cap: "3,500 daily" },
  { label: "Entertainment Arena",              cap: "5,000 capacity" },
];

export function EntertainmentChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">

      {/* ── Full-bleed image ──────────────────────── */}
      <div className="absolute inset-0">
        <Image
          src="/images/entertainment.png"
          alt="Entertainment at American Dream"
          fill
          className="object-cover object-bottom"
          sizes="100vw"
          quality={90}
        />
      </div>

      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,7,1) 0%, rgba(5,5,7,0.5) 35%, rgba(5,5,7,0.15) 65%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,5,7,0.75) 0%, transparent 55%)" }} />

      {/* ── Content ──────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-14 lg:px-20 pb-24">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted"
        >
          Entertainment
        </motion.p>

        <div className="overflow-hidden mb-2">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            Impossible
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="font-display font-bold text-ad-silver leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            to Ignore.
          </motion.h2>
        </div>

        {/* Attraction list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="mb-10 border-t border-white/[0.08]"
        >
          {ATTRACTIONS.map((a, i) => (
            <div
              key={a.label}
              className="flex items-center justify-between py-3 border-b border-white/[0.06]"
            >
              <div className="flex items-center gap-5">
                <span className="font-mono text-[9px] text-ad-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-mono text-xs md:text-sm uppercase tracking-[0.15em] text-ad-white">{a.label}</span>
              </div>
              <span className="hidden md:block font-mono text-[10px] text-ad-muted">{a.cap}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="flex items-center gap-8"
        >
          <a href="#" onClick={(e) => e.preventDefault()} className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-cyan hover:text-ad-white transition-colors duration-400 flex items-center gap-2">
            Sponsorship <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
          <button onClick={onNext} className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-silver hover:text-ad-white transition-colors duration-400 flex items-center gap-2">
            Events <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
