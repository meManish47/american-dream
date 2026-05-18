"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

const CATEGORIES = [
  {
    id: "luxury",
    label: "Luxury Maisons",
    sqft: "2,000 – 15,000 sq ft",
    image: "/images/luxury.png",
    line1: "Premium street-level",
    line2: "positions within a curated",
    line3: "luxury corridor.",
  },
  {
    id: "flagship",
    label: "Flagship Concepts",
    sqft: "5,000 – 30,000+ sq ft",
    image: "/images/retail.png",
    line1: "Transformative multi-level",
    line2: "flagship environments",
    line3: "at destination scale.",
  },
  {
    id: "dining",
    label: "Food & Beverage",
    sqft: "500 – 10,000 sq ft",
    image: "/images/dining.png",
    line1: "From intimate chef concepts",
    line2: "to rooftop dining",
    line3: "with Manhattan views.",
  },
];

export function RetailSection() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const cat = CATEGORIES.find((c) => c.id === active)!;

  return (
    <section id="retail" className="relative bg-ad-charcoal">

      {/* ── Header ────────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pt-40 pb-24">
        <FadeIn>
          <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
            Retail
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            className="font-display font-bold text-ad-white leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
          >
            Every Brand.
            <br />
            <span className="text-ad-silver">Every Category.</span>
          </h2>
        </FadeIn>
      </div>

      {/* ── Full-bleed image + overlay panel ──────────── */}
      <div className="relative h-[80vh] min-h-[560px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={cat.image}
              alt={cat.label}
              fill
              className="object-cover object-center"
              sizes="100vw"
              quality={90}
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-ad-charcoal via-ad-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ad-charcoal/80 via-transparent to-transparent" />

        {/* Animated description overlay */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pb-14 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={cat.id + "-text"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-ad-cyan mb-4">
                  {cat.sqft}
                </p>
                <p
                  className="font-display font-bold text-ad-white leading-tight max-w-lg"
                  style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
                >
                  {cat.line1}
                  <br />
                  {cat.line2}
                  <br />
                  {cat.line3}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Category selector ─────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20">
        <div className="flex border-t border-white/[0.06]">
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`
                flex-1 py-8 px-4 text-left transition-all duration-500 border-r border-white/[0.06] last:border-r-0
                ${active === c.id ? "opacity-100" : "opacity-40 hover:opacity-70"}
              `}
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ad-muted block mb-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-ad-white">
                {c.label}
              </span>
              {active === c.id && (
                <motion.div
                  layoutId="retail-indicator"
                  className="mt-3 h-px bg-ad-cyan w-8"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Leasing CTA ───────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 py-24">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <p className="font-display text-2xl md:text-3xl font-bold text-ad-white max-w-md leading-tight">
              Ready to secure your position within American Dream?
            </p>
            <a
              href="mailto:leasing@americandream.com"
              className="shrink-0 px-10 py-4 bg-ad-white text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-ad-cyan transition-colors duration-500"
            >
              Begin Leasing Conversation
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
