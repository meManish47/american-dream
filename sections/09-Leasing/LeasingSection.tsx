"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";

const PATHS = [
  {
    id: "luxury",
    label: "Luxury",
    sqft: "2,000 – 15,000 sq ft",
    copy: "Premium street-level positioning within the curated luxury corridor. White-glove onboarding. Exclusive brand adjacencies.",
    accent: "ad-gold",
  },
  {
    id: "flagship",
    label: "Flagship",
    sqft: "Up to 50,000+ sq ft",
    copy: "Transformative multi-level flagship environments. Architectural freedom. Anchor positioning. Full co-marketing support.",
    accent: "ad-white",
  },
  {
    id: "retail",
    label: "Retail",
    sqft: "1,000 – 8,000 sq ft",
    copy: "Strategic inline locations across three retail zones. High footfall, premium adjacencies, targeted demographic access.",
    accent: "ad-white",
  },
  {
    id: "fb",
    label: "F&B",
    sqft: "500 – 10,000 sq ft",
    copy: "Curated food & beverage positions across food halls, fine dining, and rooftop venue concepts.",
    accent: "ad-gold",
  },
  {
    id: "popup",
    label: "Pop-Up",
    sqft: "1 week – 6 months",
    copy: "Short-term activations, seasonal concepts, and experiential installations within America's most visited retail destination.",
    accent: "ad-white",
  },
];

const AVAILABILITY = [
  { zone: "Luxury District", status: "Limited", qty: "3 units" },
  { zone: "Flagship Zone A", status: "Available", qty: "12,000 sq ft" },
  { zone: "Food Hall", status: "Available", qty: "8 stalls" },
  { zone: "Pop-Up Suites", status: "Open", qty: "15 units" },
  { zone: "Entertainment Row", status: "Soon", qty: "2 anchors" },
];

export function LeasingSection() {
  const [active, setActive] = useState(PATHS[0].id);
  const path = PATHS.find((p) => p.id === active)!;

  return (
    <section id="leasing" className="relative bg-ad-charcoal">

      {/* ── Header ────────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pt-40 pb-24">
        <FadeIn>
          <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
            Leasing
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            className="font-display font-bold text-ad-white leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
          >
            Your Brand.
            <br />
            <span className="text-ad-silver">Our Platform.</span>
          </h2>
        </FadeIn>
      </div>

      {/* ── Path selector + content ───────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pb-24">
        <div className="grid md:grid-cols-12 gap-0">
          {/* Tabs — vertical left column */}
          <div className="md:col-span-3 border-t border-white/[0.06] md:border-t-0 md:border-r md:border-white/[0.06]">
            {PATHS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`w-full text-left px-0 md:pr-10 py-6 border-b border-white/[0.06] transition-all duration-400 group flex items-center justify-between ${
                  active === p.id ? "opacity-100" : "opacity-35 hover:opacity-60"
                }`}
              >
                <div>
                  <span className="font-mono text-[9px] text-ad-muted block mb-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-sm uppercase tracking-[0.15em] text-ad-white">
                    {p.label}
                  </span>
                </div>
                {active === p.id && (
                  <span className="text-ad-cyan text-xs">→</span>
                )}
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="md:col-span-8 md:col-start-5 pt-10 md:pt-0 md:pl-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p
                  className={`mb-4 font-mono text-[10px] uppercase tracking-[0.35em] ${
                    path.accent === "ad-gold" ? "text-ad-gold" : "text-ad-muted"
                  }`}
                >
                  {path.sqft}
                </p>
                <h3
                  className="font-display font-bold text-ad-white leading-tight tracking-tight mb-8"
                  style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
                >
                  {path.label} Leasing
                </h3>
                <p className="text-ad-silver text-lg leading-relaxed mb-14 max-w-lg">
                  {path.copy}
                </p>
                <a
                  href="mailto:leasing@americandream.com"
                  className="group inline-flex items-center gap-3 px-10 py-4 bg-ad-white text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-ad-cyan transition-colors duration-500"
                >
                  Begin Conversation
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Availability strip ────────────────────────── */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 py-20">
          <FadeIn>
            <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
              Current Availability
            </p>
          </FadeIn>
          <div className="space-y-0">
            {AVAILABILITY.map((a, i) => (
              <motion.div
                key={a.zone}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.06 }}
                className="flex items-center justify-between py-5 border-b border-white/[0.06]"
              >
                <span className="text-ad-white text-sm">{a.zone}</span>
                <div className="flex items-center gap-8">
                  <span className="font-mono text-xs text-ad-muted">{a.qty}</span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-[0.2em] ${
                      a.status === "Limited"
                        ? "text-ad-gold"
                        : a.status === "Available" || a.status === "Open"
                        ? "text-emerald-400"
                        : "text-ad-muted"
                    }`}
                  >
                    {a.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <FadeIn>
              <a
                href="tel:+12015551234"
                className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ad-silver hover:text-ad-white transition-colors duration-500"
              >
                Call the Leasing Team
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
