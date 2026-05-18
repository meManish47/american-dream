"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const CATS = [
  { id: "luxury",   label: "Luxury Maisons",   sqft: "2,000 – 15,000 sq ft", image: "/images/luxury.png",  copy: "Premium street-level positions within a curated luxury corridor. White-glove onboarding. Exclusive adjacencies." },
  { id: "flagship", label: "Flagship Concepts", sqft: "5,000 – 30,000+ sq ft", image: "/images/retail.png",  copy: "Transformative multi-level flagship environments at destination scale. Architectural freedom. Anchor positioning." },
  { id: "dining",   label: "Food & Beverage",   sqft: "500 – 10,000 sq ft",   image: "/images/dining.png", copy: "From chef-driven fine dining to a 40-vendor global food hall. Rooftop venues with Manhattan skyline views." },
];

export function RetailChapter({ onNext }: ChapterProps) {
  const [active, setActive] = useState(0);
  const cat = CATS[active];

  return (
    <div className="relative w-full h-full overflow-hidden">

      {/* ── Full-bleed background image ────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={cat.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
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

      {/* ── Overlays ─────────────────────────────── */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(14,14,18,1) 0%, rgba(14,14,18,0.4) 45%, transparent 70%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(14,14,18,0.8) 0%, transparent 55%)" }} />

      {/* ── Content — bottom positioned ──────────── */}
      <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-14 lg:px-20 pb-24">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted"
        >
          Retail
        </motion.p>

        {/* Animated category headline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id + "-text"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ad-cyan">
              {cat.sqft}
            </p>
            <h2
              className="font-display font-bold text-ad-white leading-tight tracking-tight mb-6 max-w-xl"
              style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}
            >
              {cat.label}
            </h2>
            <p className="text-ad-silver text-base leading-relaxed max-w-lg mb-10">{cat.copy}</p>
          </motion.div>
        </AnimatePresence>

        {/* Category tabs + CTA row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex gap-0">
            {CATS.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setActive(i)}
                className={`
                  px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] border-r border-white/10 last:border-r-0
                  transition-all duration-400
                  ${i === active ? "text-ad-white" : "text-ad-muted hover:text-ad-silver"}
                `}
              >
                {c.label}
                {i === active && (
                  <motion.div layoutId="cat-line" className="mt-1 h-px bg-ad-cyan" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a href="mailto:leasing@americandream.com" className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-gold hover:text-ad-gold-light transition-colors duration-400 flex items-center gap-2">
              Leasing Enquiry <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            <button onClick={onNext} className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-silver hover:text-ad-white transition-colors duration-400 flex items-center gap-2">
              Luxury <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
