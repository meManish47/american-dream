"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

export function IntroChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-ad-black">

      <Image
        src="/images/hero.png"
        alt="American Dream"
        fill priority quality={90}
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(5,5,7,0.82) 0%, rgba(5,5,7,0.3) 60%, transparent 100%)" }} />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(5,5,7,0.95) 0%, transparent 55%)" }} />

      {/* Content — safe zone: topnav 52px + bottom nav 52px */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="absolute inset-0 flex flex-col justify-end"
        style={{ padding: "52px 5rem 80px 5rem" }}
      >
        {/* Location */}
        <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-white/50 mb-6">
          East Rutherford, New Jersey
        </p>

        {/* Headline — two lines, safe size */}
        <h1
          className="font-display font-bold text-white mb-3"
          style={{ fontSize: "clamp(2.2rem, 5.5vw, 5.2rem)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
        >
          Where Global Brands
        </h1>
        <h1
          className="font-display font-bold text-white mb-10"
          style={{ fontSize: "clamp(2.2rem, 5.5vw, 5.2rem)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
        >
          Become{" "}
          <span style={{ color: "#00e5ff" }}>Experiences.</span>
        </h1>

        {/* Sub */}
        <p className="text-white/60 mb-10 max-w-sm" style={{ fontSize: "0.95rem", lineHeight: 1.7 }}>
          3 million sq ft of luxury retail, world-class entertainment,
          and destination dining — 10 minutes from Manhattan.
        </p>

        {/* CTAs */}
        <div className="flex items-center gap-6 flex-wrap">
          <button
            onClick={onNext}
            className="px-7 py-3 bg-white text-black font-mono text-[11px] tracking-[0.14em] uppercase font-semibold hover:bg-[#00e5ff] transition-colors duration-400"
          >
            Enter Experience →
          </button>
          <a
            href="mailto:leasing@americandream.com"
            className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/50 hover:text-white transition-colors duration-300"
          >
            Leasing Enquiry
          </a>
        </div>
      </motion.div>
    </div>
  );
}
