"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

function Count({ to, delay = 0 }: { to: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now() + delay * 1000;
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min(Math.max((now - t0) / 2000, 0), 1);
      setN(Math.round((1 - Math.pow(2, -10 * p)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, delay]);
  return <span ref={ref}>{n}</span>;
}

export function AboutChapter({ onNext }: ChapterProps) {
  const stats = [
    { to: 3,  sfx: "M+",  label: "Annual Visitors" },
    { to: 3,  sfx: "M",   label: "Sq Ft of Destination" },
    { to: 55, sfx: "M+",  label: "Consumer Reach" },
  ];

  return (
    <div className="relative w-full h-full overflow-y-auto" style={{ background: "#050507" }}>

      {/* ── Ghost background image ─────────────────── */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.08 }}>
        <Image
          src="/images/hero.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
      </div>

      {/* ── Gradient overlay — seals the ghost image ─ */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(135deg, rgba(5,5,7,0.92) 0%, rgba(5,5,7,0.7) 50%, rgba(5,5,7,0.9) 100%)" }} />

      {/* ── Cyan ambient glow — bottom left ──────────── */}
      <div className="absolute pointer-events-none"
        style={{
          bottom: "-10%", left: "-5%",
          width: "55vw", height: "55vw",
          background: "radial-gradient(circle, rgba(0,229,255,0.07) 0%, transparent 65%)",
          filter: "blur(40px)",
        }} />

      {/* ── Warm gold glow — top right ───────────────── */}
      <div className="absolute pointer-events-none"
        style={{
          top: "-5%", right: "-5%",
          width: "40vw", height: "40vw",
          background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 65%)",
          filter: "blur(50px)",
        }} />

      {/* ── Subtle grid pattern ───────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" style={{
        opacity: 0.018,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
      }} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ padding: "88px 5rem 80px 5rem", minHeight: "100%" }}
        className="flex flex-col justify-center"
      >

        {/* Label */}
        <p className="font-mono text-[10px] tracking-[0.42em] uppercase text-white/35 mb-10">
          About American Dream
        </p>

        {/* Headline */}
        <h2
          className="font-display font-bold text-white mb-1"
          style={{ fontSize: "clamp(2rem, 4.5vw, 4.2rem)", lineHeight: 1.1, letterSpacing: "-0.025em" }}
        >
          Scale Without
        </h2>
        <h2
          className="font-display font-bold mb-12"
          style={{
            fontSize: "clamp(2rem, 4.5vw, 4.2rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            color: "rgba(240,240,245,0.45)",
          }}
        >
          Precedent.
        </h2>

        {/* Stats — 3 clean rows */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          {stats.map(({ to, sfx, label }, i) => (
            <div
              key={label}
              className="flex items-center justify-between"
              style={{ padding: "1.25rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <span
                className="font-display font-bold text-white tabular-nums"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3.6rem)", lineHeight: 1 }}
              >
                <Count to={to} delay={i * 0.08} />{sfx}
              </span>
              <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-white/35">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Quote + next CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-10">
          <p className="text-white/40 max-w-sm" style={{ fontSize: "0.9rem", lineHeight: 1.7 }}>
            "10 minutes from Midtown Manhattan. Adjacent to MetLife Stadium.
            At the center of 55 million consumers."
          </p>
          <button
            onClick={onNext}
            className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/50 hover:text-white transition-colors duration-300 shrink-0"
          >
            Retail & Luxury →
          </button>
        </div>

      </motion.div>
    </div>
  );
}
