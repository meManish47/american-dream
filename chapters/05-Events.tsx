"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const FORMATS = [
  { n: "01", label: "Concerts & Live Music",   cap: "5,000 cap." },
  { n: "02", label: "Fashion & Brand Launches", cap: "2,500 cap." },
  { n: "03", label: "Corporate Conferences",    cap: "8,000 cap." },
  { n: "04", label: "Brand Activations",        cap: "Flexible"   },
];

const TIERS = ["Title Partner", "Premier Partner", "Associate Partner"];

export function EventsChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#12121a]">

      {/* Ghost bg */}
      <Image src="/images/events.png" alt="Events"
        fill className="object-cover object-center" sizes="100vw" style={{ opacity: 0.16 }} />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(18,18,26,0.9) 0%, rgba(18,18,26,0.55) 50%, rgba(18,18,26,0.92) 100%)" }} />

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative h-full flex flex-col justify-center"
        style={{ padding: "72px 5rem 72px 5rem" }}
      >

        <p className="font-mono text-[10px] tracking-[0.42em] uppercase mb-10" style={{ color: "rgba(255,255,255,0.35)" }}>
          Events & Sponsorship
        </p>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">

          {/* Left — events */}
          <div>
            <h2
              className="font-display font-bold text-white mb-8"
              style={{ fontSize: "clamp(1.8rem, 3.8vw, 3.6rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              America's Premier Event Stage.
            </h2>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              {FORMATS.map((f) => (
                <div key={f.n} className="flex items-center justify-between"
                  style={{ padding: "0.75rem 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-[9px] tabular-nums" style={{ color: "rgba(255,255,255,0.25)" }}>{f.n}</span>
                    <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-white">{f.label}</span>
                  </div>
                  <span className="font-mono text-[9px]" style={{ color: "rgba(255,255,255,0.3)" }}>{f.cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — sponsorship */}
          <div style={{ borderLeft: "1px solid rgba(255,255,255,0.07)", paddingLeft: "3rem" }}>
            <p className="font-mono text-[10px] tracking-[0.42em] uppercase mb-7" style={{ color: "rgba(255,255,255,0.35)" }}>
              Partnership Tiers
            </p>

            <div className="space-y-4 mb-8">
              {TIERS.map((t, i) => (
                <div key={t} className="flex items-center gap-4">
                  <span className="font-mono text-[9px] tabular-nums" style={{ color: "rgba(255,255,255,0.25)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="font-display font-bold"
                    style={{
                      fontSize: "clamp(1.1rem, 2vw, 1.6rem)",
                      lineHeight: 1.2,
                      color: i === 0 ? "#c9a84c" : "rgba(240,240,245,0.75)",
                    }}
                  >
                    {t}
                  </span>
                </div>
              ))}
            </div>

            <p style={{ color: "rgba(240,240,245,0.45)", fontSize: "0.88rem", lineHeight: 1.75, maxWidth: "22rem" }}>
              Category-exclusive partnerships. 15M–100M+ annual impressions.
              Immersive on-site brand environments.
            </p>

            <div className="mt-8">
              <a
                href="mailto:sponsorship@americandream.com"
                className="inline-flex items-center gap-2 px-6 py-3 font-mono text-[11px] tracking-[0.15em] uppercase font-semibold transition-colors duration-400"
                style={{ background: "#fff", color: "#050507" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#00e5ff")}
                onMouseLeave={e => (e.currentTarget.style.background = "#fff")}
              >
                Partnership Deck →
              </a>
            </div>
          </div>
        </div>

        {/* Next */}
        <div className="mt-10">
          <button onClick={onNext}
            className="font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.4)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
          >
            Leasing & Contact →
          </button>
        </div>

      </motion.div>
    </div>
  );
}
