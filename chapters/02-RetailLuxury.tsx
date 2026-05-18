"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const CATS = [
  { id: "luxury",   label: "Luxury Maisons",  sqft: "2,000 – 15,000 sq ft", image: "/images/luxury.png",  copy: "Premium positions within the curated luxury corridor. Exclusive adjacencies. White-glove onboarding." },
  { id: "flagship", label: "Flagship Retail",  sqft: "5,000 – 30,000+ sq ft", image: "/images/retail.png",  copy: "Transformative multi-level flagship environments at destination scale. Full architectural freedom." },
  { id: "dining",   label: "Food & Beverage",  sqft: "500 – 10,000 sq ft",   image: "/images/dining.png",  copy: "Chef-driven concepts, a 40-vendor food hall, and rooftop bars with Manhattan skyline views." },
];

export function RetailLuxuryChapter({ onNext }: ChapterProps) {
  const [active, setActive] = useState(0);
  const cat = CATS[active];

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#050507]">

      {/* Background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={cat.id}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image src={cat.image} alt={cat.label} fill className="object-cover object-center" sizes="100vw" quality={90} />
        </motion.div>
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,7,0.97) 0%, rgba(5,5,7,0.55) 38%, rgba(5,5,7,0.1) 65%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,5,7,0.88) 0%, transparent 58%)" }} />

      {/* Content — bottom-left, 5rem left padding */}
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col"
        style={{ padding: "0 5rem 72px 5rem" }}
      >
        {/* Category tabs */}
        <div
          className="flex items-center gap-8 mb-8"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "16px" }}
        >
          {CATS.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className="relative pb-1 font-mono text-[10px] tracking-[0.22em] uppercase whitespace-nowrap transition-colors duration-300"
              style={{ color: i === active ? "#f0f0f5" : "#3a3a4a" }}
            >
              {c.label}
              {i === active && (
                <motion.span
                  layoutId="retail-underline"
                  className="absolute -bottom-[17px] left-0 right-0 h-px"
                  style={{ backgroundColor: "#00e5ff" }}
                  transition={{ type: "spring", stiffness: 380, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Animated text panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id + "-txt"}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase mb-3" style={{ color: "#00e5ff" }}>
              {cat.sqft}
            </p>
            <h2
              className="font-display font-bold text-white mb-4"
              style={{ fontSize: "clamp(1.8rem, 3.8vw, 3.4rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              {cat.label}
            </h2>
            <p className="mb-8 max-w-md" style={{ color: "rgba(240,240,245,0.65)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              {cat.copy}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* CTAs */}
        <div className="flex items-center gap-8">
          <a href="mailto:leasing@americandream.com"
            className="font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300"
            style={{ color: "#c9a84c" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#e8c97e")}
            onMouseLeave={e => (e.currentTarget.style.color = "#c9a84c")}
          >
            Leasing Enquiry →
          </a>
          <button onClick={onNext}
            className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/40 hover:text-white transition-colors duration-300"
          >
            Dining →
          </button>
        </div>
      </div>
    </div>
  );
}
