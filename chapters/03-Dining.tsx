"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

export function DiningChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0e0e12]">

      <Image src="/images/dining.png" alt="Dining at American Dream"
        fill className="object-cover object-center" sizes="100vw" quality={90} />

      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(14,14,18,0.97) 0%, rgba(14,14,18,0.4) 40%, transparent 65%)" }} />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(14,14,18,0.88) 0%, transparent 58%)" }} />

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-x-0 bottom-0 flex flex-col"
        style={{ padding: "0 5rem 72px 5rem" }}
      >
        <p className="font-mono text-[10px] tracking-[0.42em] uppercase mb-6" style={{ color: "rgba(255,255,255,0.35)" }}>
          Dining & Lifestyle
        </p>

        <h2
          className="font-display font-bold text-white"
          style={{ fontSize: "clamp(2rem, 4.8vw, 4.6rem)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
        >
          Culture on the Plate.
        </h2>

        <p className="mt-6 mb-8 max-w-sm" style={{ color: "rgba(240,240,245,0.6)", fontSize: "0.95rem", lineHeight: 1.75 }}>
          Chef-driven fine dining, a 40-vendor global food hall,
          rooftop cocktail bars, and nightlife — all under one roof.
        </p>

        <div className="flex items-center gap-8 flex-wrap">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xl font-bold text-white">100+</span>
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>F&B Concepts</span>
          </div>
          <div className="w-px h-3.5" style={{ background: "rgba(255,255,255,0.12)" }} />
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xl font-bold text-white">2</span>
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>Rooftop Venues</span>
          </div>
          <div className="w-px h-3.5 hidden md:block" style={{ background: "rgba(255,255,255,0.12)" }} />
          <button onClick={onNext}
            className="font-mono text-[11px] tracking-[0.16em] uppercase hidden md:block transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.45)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
          >
            Entertainment →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
