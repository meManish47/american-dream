"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

export function DiningSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="dining" ref={ref} className="relative bg-ad-charcoal">

      {/* ── Label + headline ──────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pt-40 pb-24">
        <FadeIn>
          <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
            Dining & Lifestyle
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            className="font-display font-bold text-ad-white leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
          >
            Culture
            <br />
            on the Plate.
          </h2>
        </FadeIn>
      </div>

      {/* ── Full-bleed image ──────────────────────────── */}
      <div className="relative h-[75vh] min-h-[500px] overflow-hidden">
        <motion.div className="absolute inset-0 scale-110 will-change-transform" style={{ y: bgY }}>
          <Image
            src="/images/dining.png"
            alt="Dining at American Dream"
            fill
            className="object-cover object-center"
            sizes="100vw"
            quality={90}
          />
        </motion.div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(14,14,18,0.3) 0%, transparent 40%, rgba(14,14,18,0.9) 100%)" }} />
      </div>

      {/* ── Sparse copy block ─────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 py-32">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5 md:col-start-2">
            <FadeIn>
              <p className="text-ad-silver text-xl leading-relaxed">
                From intimate chef's table concepts to a 40-vendor global food hall, 
                rooftop cocktail bars to nightlife programming — American Dream 
                is where food culture meets destination entertainment.
              </p>
            </FadeIn>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <FadeIn delay={0.15}>
              <div className="space-y-8 pt-2">
                {[
                  { n: "100+", l: "F&B Concepts" },
                  { n: "2", l: "Rooftop Venues" },
                  { n: "40+", l: "Food Hall Vendors" },
                ].map(({ n, l }) => (
                  <div key={l} className="flex items-baseline gap-4">
                    <span className="font-mono text-3xl font-bold text-ad-white">{n}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ad-muted">{l}</span>
                  </div>
                ))}

                <div className="pt-4">
                  <a
                    href="mailto:leasing@americandream.com"
                    className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ad-gold hover:text-ad-gold-light transition-colors duration-500"
                  >
                    F&amp;B Leasing
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
