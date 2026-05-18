"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FadeIn } from "@/components/motion/FadeIn";

// ── Animated counter ──────────────────────────────────────────────
function BigNumber({
  value,
  suffix,
  delay = 0,
}: {
  value: number;
  suffix: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now() + delay * 1000;
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 2400, 0), 1);
      const eased = 1 - Math.pow(2, -10 * t);
      setCount(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

// ── Section ───────────────────────────────────────────────────────
export function WhySection() {
  return (
    <section id="why" className="relative bg-ad-black">

      {/* ── Statement headline ─────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pt-40 pb-32">
        <FadeIn>
          <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
            Why American Dream
          </p>
        </FadeIn>

        <div className="overflow-hidden mb-2">
          <FadeIn delay={0.05}>
            <h2
              className="font-display font-bold text-ad-white leading-[0.9] tracking-tight"
              style={{ fontSize: "clamp(3.5rem, 9vw, 8.5rem)" }}
            >
              Scale Without
            </h2>
          </FadeIn>
        </div>
        <div className="overflow-hidden">
          <FadeIn delay={0.15}>
            <h2
              className="font-display font-bold text-ad-silver leading-[0.9] tracking-tight"
              style={{ fontSize: "clamp(3.5rem, 9vw, 8.5rem)" }}
            >
              Precedent.
            </h2>
          </FadeIn>
        </div>
      </div>

      {/* ── Full-bleed hero image ───────────────────── */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/images/hero.png')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ad-black via-transparent to-ad-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-ad-black/40 via-transparent to-ad-black/40" />
      </div>

      {/* ── 3 big numbers ──────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pt-32 pb-40">
        {[
          {
            value: 3,
            suffix: "M+",
            unit: "Annual Visitors",
            context:
              "Year-round foot traffic drawn from across the tri-state region and international tourism.",
            delay: 0,
          },
          {
            value: 3,
            suffix: "M",
            unit: "Square Feet",
            context:
              "The largest entertainment-retail destination in the Western Hemisphere — a city within a building.",
            delay: 0.1,
          },
          {
            value: 55,
            suffix: "M+",
            unit: "Consumer Reach",
            context:
              "Combined population within a 2-hour drive. Positioned at the center of the world's wealthiest corridor.",
            delay: 0.2,
          },
        ].map(({ value, suffix, unit, context, delay }) => (
          <motion.div
            key={unit}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
            className="grid md:grid-cols-2 items-end gap-8 py-16 border-b border-white/[0.06] last:border-b-0"
          >
            {/* The number */}
            <div>
              <span
                className="font-display font-bold text-ad-white leading-none"
                style={{ fontSize: "clamp(5rem, 13vw, 11rem)" }}
              >
                <BigNumber value={value} suffix={suffix} delay={delay} />
              </span>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.35em] text-ad-muted">
                {unit}
              </p>
            </div>

            {/* Context copy */}
            <p className="text-ad-silver text-lg leading-relaxed max-w-sm md:text-right md:ml-auto">
              {context}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ── Location pull-quote ─────────────────────── */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 py-24">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted mb-8">
                Location
              </p>
              <p
                className="font-display font-bold text-ad-white leading-tight tracking-tight"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)" }}
              >
                "10 minutes from Midtown Manhattan.
                Adjacent to MetLife Stadium.
                At the center of{" "}
                <span className="text-ad-silver">
                  55 million consumers.
                </span>"
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
