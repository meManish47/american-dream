"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

export function LuxurySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="luxury" ref={ref} className="relative bg-ad-black">

      {/* ── Full-bleed image with parallax ────────────── */}
      <div className="relative h-screen min-h-[700px] overflow-hidden">
        <motion.div className="absolute inset-0 scale-110 will-change-transform" style={{ y: bgY }}>
          <Image
            src="/images/luxury.png"
            alt="The Luxury District at American Dream"
            fill
            className="object-cover object-center"
            sizes="100vw"
            quality={90}
          />
        </motion.div>

        {/* Overlays */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,5,7,0.15) 0%, transparent 30%, rgba(5,5,7,0.85) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,5,7,0.7) 0%, transparent 60%)" }} />

        {/* Content — bottom-left anchored */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pb-20 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
                The Luxury District
              </p>
              <h2
                className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
              >
                Fashion at
                <br />
                <span className="italic text-ad-gold">Destination</span>
                <br />
                Scale.
              </h2>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Editorial text below ───────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 py-32">
        <div className="grid md:grid-cols-2 gap-20 items-start">
          <FadeIn>
            <p className="text-ad-silver text-xl md:text-2xl leading-relaxed">
              A dedicated luxury corridor curated for the world's most prestigious maisons.
              Premium adjacencies. Affluent clientele. Unmatched positioning.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-10">
              {[
                {
                  label: "Avg. Household Income",
                  value: "$95K+",
                },
                {
                  label: "International Visitors",
                  value: "28%",
                },
                {
                  label: "Repeat Visitors",
                  value: "74%",
                },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-baseline justify-between border-b border-white/[0.06] pb-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ad-muted">{label}</span>
                  <span className="font-mono text-2xl font-bold text-ad-white">{value}</span>
                </div>
              ))}

              <div className="pt-4">
                <a
                  href="mailto:leasing@americandream.com"
                  className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ad-gold hover:text-ad-gold-light transition-colors duration-500"
                >
                  Luxury Leasing Enquiry
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
