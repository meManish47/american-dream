"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

const ATTRACTIONS = [
  {
    label: "Nickelodeon Universe® Theme Park",
    caption: "35 rides & attractions spanning 8 acres.",
  },
  {
    label: "DreamWorks Water Park",
    caption: "America's largest indoor water park.",
  },
  {
    label: "SEA LIFE Aquarium",
    caption: "5,000+ marine creatures in 35 environments.",
  },
  {
    label: "Entertainment Arena",
    caption: "5,000 capacity. Full production infrastructure.",
  },
];

export function EntertainmentSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1]);

  return (
    <section id="entertainment" ref={ref} className="relative bg-ad-black">

      {/* ── Full-screen cinematic image ────────────────── */}
      <div className="relative h-screen min-h-[700px] overflow-hidden">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ scale: bgScale }}
        >
          <Image
            src="/images/entertainment.png"
            alt="Entertainment at American Dream"
            fill
            className="object-cover object-bottom"
            sizes="100vw"
            quality={90}
          />
        </motion.div>

        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,5,7,0.5) 0%, rgba(5,5,7,0.1) 40%, rgba(5,5,7,0.85) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,5,7,0.6) 0%, transparent 55%)" }} />

        {/* Headline — centred on the image */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
                Entertainment & Attractions
              </p>
              <h2
                className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
              >
                Impossible
                <br />
                to Ignore.
              </h2>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Sparse attraction list ─────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pt-24 pb-16">
        <FadeIn>
          <p className="mb-20 text-ad-silver text-xl max-w-xl leading-relaxed">
            The Western Hemisphere's most ambitious entertainment complex — where brands 
            don't just advertise, they become the experience.
          </p>
        </FadeIn>

        <div className="border-t border-white/[0.06]">
          {ATTRACTIONS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className="flex items-baseline justify-between py-8 border-b border-white/[0.06] group cursor-default"
            >
              <div className="flex items-baseline gap-6">
                <span className="font-mono text-[10px] text-ad-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl md:text-2xl font-bold text-ad-white group-hover:text-ad-silver transition-colors duration-500">
                  {a.label}
                </span>
              </div>
              <span className="hidden md:block font-mono text-xs text-ad-muted text-right max-w-xs">
                {a.caption}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── CTA row ───────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pb-32">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <a
              href="#sponsorship"
              onClick={(e) => { e.preventDefault(); document.getElementById("sponsorship")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ad-cyan hover:text-ad-white transition-colors duration-500"
            >
              Explore Sponsorship
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <span className="hidden md:block w-px h-4 bg-white/10" />
            <a
              href="mailto:events@americandream.com"
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ad-silver hover:text-ad-white transition-colors duration-500"
            >
              Venue Enquiry
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
