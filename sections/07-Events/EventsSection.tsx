"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

const EVENT_TYPES = [
  { label: "Concerts & Live Music", cap: "5,000" },
  { label: "Fashion & Brand Launches", cap: "2,500" },
  { label: "Corporate & Conferences", cap: "8,000" },
  { label: "Experiential Activations", cap: "Flexible" },
];

export function EventsSection() {
  return (
    <section id="events" className="relative bg-ad-deep">

      {/* ── Background image ──────────────────────────── */}
      <div className="absolute inset-0">
        <Image
          src="/images/events.png"
          alt="Events at American Dream"
          fill
          className="object-cover object-center opacity-15"
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #12121a 0%, rgba(18,18,26,0.6) 50%, #12121a 100%)" }} />
      </div>

      {/* ── Content ───────────────────────────────────── */}
      <div className="relative max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pt-40 pb-40">

        {/* Label + headline */}
        <FadeIn>
          <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
            Events & Platform
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-10 items-end mb-32">
          <FadeIn delay={0.05}>
            <h2
              className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
              style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
            >
              America's Premier
              <br />
              <span className="text-ad-silver">Event Stage.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-ad-silver text-lg leading-relaxed">
              From Grammy-level concerts to Fortune 500 product launches — 
              American Dream is the global stage where moments become 
              cultural milestones.
            </p>
          </FadeIn>
        </div>

        {/* Event types — editorial list */}
        <div className="border-t border-white/[0.06] mb-24">
          {EVENT_TYPES.map((e, i) => (
            <motion.div
              key={e.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
              className="flex items-center justify-between py-9 border-b border-white/[0.06]"
            >
              <div className="flex items-center gap-6">
                <span className="font-mono text-[10px] text-ad-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl md:text-3xl font-bold text-ad-white">
                  {e.label}
                </span>
              </div>
              <span className="font-mono text-sm text-ad-muted">
                Cap. {e.cap}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA row */}
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div>
              <p
                className="font-display font-bold text-ad-white leading-tight"
                style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
              >
                Planning a major event?<br />
                <span className="text-ad-silver">Let's talk production.</span>
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="mailto:events@americandream.com"
                className="group px-10 py-4 bg-ad-white text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-ad-cyan transition-colors duration-500"
              >
                Contact Events Team
              </a>
              <a
                href="#venues"
                onClick={(e) => { e.preventDefault(); document.getElementById("venues")?.scrollIntoView({ behavior: "smooth" }); }}
                className="group px-10 py-4 border border-white/20 text-ad-white font-mono text-[11px] uppercase tracking-[0.2em] hover:border-white/50 hover:bg-white/5 transition-all duration-500"
              >
                View Venues
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
