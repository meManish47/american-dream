"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imgScale   = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY      = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const overlayOp  = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.9]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative w-full h-screen min-h-[720px] flex items-center overflow-hidden"
    >
      {/* ── Background ──────────────────────────────────────── */}
      <motion.div className="absolute inset-0 z-0 will-change-transform" style={{ scale: imgScale }}>
        <Image
          src="/images/hero.png"
          alt="American Dream"
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* ── Overlays ────────────────────────────────────────── */}
      <motion.div
        className="absolute inset-0 z-10 bg-ad-black"
        style={{ opacity: overlayOp }}
      />
      {/* Strong bottom fade so headline area is clean */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ad-black via-transparent to-transparent" style={{ background: "linear-gradient(to top, #050507 0%, rgba(5,5,7,0.2) 35%, transparent 60%)" }} />
      <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(to right, rgba(5,5,7,0.7) 0%, transparent 55%)" }} />

      {/* ── Content ─────────────────────────────────────────── */}
      <motion.div
        className="relative z-20 w-full max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20"
        style={{ y: textY }}
      >
        {/* Pre-label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-silver"
        >
          East Rutherford, New Jersey
        </motion.p>

        {/* Headline — single line stagger */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(4rem, 11vw, 10rem)" }}
          >
            Where Global
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-2">
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.75 }}
            className="block font-display font-bold text-ad-white leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(4rem, 11vw, 10rem)" }}
          >
            Brands Become
          </motion.span>
        </div>

        <div className="overflow-hidden">
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
            className="block font-display font-bold italic text-ad-cyan leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(4rem, 11vw, 10rem)" }}
          >
            Experiences.
          </motion.span>
        </div>

        {/* Sub line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
          className="mt-10 text-ad-silver text-base md:text-lg max-w-sm leading-relaxed"
        >
          3&thinsp;million square feet.&ensp;
          The most powerful entertainment&#8209;retail platform in North America.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.7 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <button
            onClick={() => document.getElementById("why")?.scrollIntoView({ behavior: "smooth" })}
            className="group px-8 py-4 bg-ad-cyan text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-ad-white transition-colors duration-500"
          >
            Explore
            <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
          <a
            href="mailto:leasing@americandream.com"
            className="px-8 py-4 border border-white/20 text-ad-white font-mono text-[11px] uppercase tracking-[0.2em] hover:border-white/60 hover:bg-white/5 transition-all duration-500"
          >
            Leasing Enquiry
          </a>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-10 right-10 md:right-14 z-20 flex flex-col items-center gap-3"
      >
        <div className="w-px h-20 bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full bg-ad-cyan/60"
            animate={{ height: ["0%", "100%", "0%"], top: ["0%", "0%", "100%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
          />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ad-muted" style={{ writingMode: "vertical-rl" }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
