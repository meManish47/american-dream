"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const PATHS = [
  { id: "luxury",   label: "Luxury",   sqft: "2,000 – 15,000 sq ft",  copy: "Premium positions within the curated luxury corridor. Exclusive adjacencies, white-glove onboarding.", gold: true },
  { id: "flagship", label: "Flagship", sqft: "Up to 50,000+ sq ft",   copy: "Anchor flagship environments. Full architectural freedom, national co-marketing support." },
  { id: "retail",   label: "Retail",   sqft: "1,000 – 8,000 sq ft",   copy: "Inline positions across three retail zones. High footfall, premium demographic targeting." },
  { id: "fb",       label: "F&B",      sqft: "500 – 10,000 sq ft",    copy: "Curated positions from intimate chef concepts to large food hall stalls." },
  { id: "popup",    label: "Pop-Up",   sqft: "1 week – 6 months",     copy: "Short-term activations in America's most visited retail destination." },
];

export function LeasingChapter({ onNext: _ }: ChapterProps) {
  const [active, setActive] = useState(0);
  const path = PATHS[active];

  return (
    <div className="relative w-full h-full overflow-y-auto" style={{ background: "#0a0a0f" }}>

      {/* ── Ghost background image ─────────────────── */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.09 }}>
        <Image
          src="/images/retail.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
      </div>

      {/* ── Dark gradient seal ─────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(160deg, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.72) 50%, rgba(10,10,15,0.95) 100%)" }} />

      {/* ── Gold glow — bottom right ──────────────────── */}
      <div className="absolute pointer-events-none"
        style={{
          bottom: "-8%", right: "0%",
          width: "52vw", height: "52vw",
          background: "radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 60%)",
          filter: "blur(50px)",
        }} />

      {/* ── Cyan glow — top left ──────────────────────── */}
      <div className="absolute pointer-events-none"
        style={{
          top: "5%", left: "-5%",
          width: "38vw", height: "38vw",
          background: "radial-gradient(circle, rgba(0,229,255,0.055) 0%, transparent 65%)",
          filter: "blur(45px)",
        }} />

      {/* ── Subtle grid ─────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" style={{
        opacity: 0.016,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ minHeight: "100%", padding: "88px 5rem 80px 5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}
      >

        <p className="font-mono text-[10px] tracking-[0.42em] uppercase mb-10" style={{ color: "rgba(255,255,255,0.35)" }}>
          Leasing & Contact
        </p>

        <h2
          className="font-display font-bold text-white mb-1"
          style={{ fontSize: "clamp(2rem, 4.2vw, 4rem)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
        >
          Your Brand.
        </h2>
        <h2
          className="font-display font-bold mb-12"
          style={{ fontSize: "clamp(2rem, 4.2vw, 4rem)", lineHeight: 1.08, letterSpacing: "-0.025em", color: "rgba(240,240,245,0.42)" }}
        >
          Our Platform.
        </h2>

        {/* Path selector */}
        <div
          className="grid gap-0"
          style={{ gridTemplateColumns: "1fr 2fr", borderTop: "1px solid rgba(255,255,255,0.07)", marginBottom: "3rem" }}
        >
          {/* Tabs */}
          <div style={{ borderRight: "1px solid rgba(255,255,255,0.07)", paddingRight: "2rem" }}>
            {PATHS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className="w-full text-left flex items-center gap-4 transition-colors duration-300"
                style={{
                  padding: "1rem 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  color: i === active ? "#f0f0f5" : "rgba(255,255,255,0.25)",
                }}
              >
                <span className="font-mono text-[9px] tabular-nums" style={{ color: "rgba(255,255,255,0.2)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase">{p.label}</span>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div style={{ paddingLeft: "3rem", paddingTop: "1.25rem" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={path.id}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <p className="font-mono text-[10px] tracking-[0.32em] uppercase mb-3"
                  style={{ color: path.gold ? "#c9a84c" : "rgba(255,255,255,0.35)" }}>
                  {path.sqft}
                </p>
                <h3
                  className="font-display font-bold text-white mb-4"
                  style={{ fontSize: "clamp(1.5rem, 3vw, 2.6rem)", lineHeight: 1.15, letterSpacing: "-0.015em" }}
                >
                  {path.label} Leasing
                </h3>
                <p className="mb-8" style={{ color: "rgba(240,240,245,0.6)", fontSize: "0.93rem", lineHeight: 1.75, maxWidth: "28rem" }}>
                  {path.copy}
                </p>
                <a
                  href="mailto:leasing@americandream.com"
                  className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase font-semibold transition-colors duration-400"
                  style={{ padding: "0.75rem 1.75rem", background: "#fff", color: "#0e0e12" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#00e5ff")}
                  onMouseLeave={e => (e.currentTarget.style.background = "#fff")}
                >
                  Begin Conversation →
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Contact footer */}
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "2rem" }}
        >
          <div>
            <p className="font-mono text-[9px] tracking-[0.4em] uppercase mb-2" style={{ color: "rgba(255,255,255,0.25)" }}>
              American Dream — East Rutherford, NJ
            </p>
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.8rem" }}>10 minutes from Midtown Manhattan</p>
          </div>
          <div className="flex gap-8">
            {[["Leasing", "leasing@americandream.com"], ["Sponsorship", "sponsorship@americandream.com"], ["Events", "events@americandream.com"]].map(([l, h]) => (
              <a key={l} href={`mailto:${h}`}
                className="font-mono text-[9px] tracking-[0.22em] uppercase transition-colors duration-300"
                style={{ color: "rgba(255,255,255,0.3)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
              >{l}</a>
            ))}
          </div>
        </div>

      </motion.div>
    </div>
  );
}
