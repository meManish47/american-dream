"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const ATTRACTIONS = [
  { n: "01", label: "Nickelodeon Universe® Theme Park" },
  { n: "02", label: "DreamWorks Water Park"            },
  { n: "03", label: "SEA LIFE Aquarium"               },
  { n: "04", label: "Entertainment Arena — 5,000 cap." },
];

export function EntertainmentChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#050507]">

      <Image src="/images/entertainment.png" alt="Entertainment"
        fill className="object-cover object-bottom" sizes="100vw" quality={90} />

      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(5,5,7,0.97) 0%, rgba(5,5,7,0.55) 40%, rgba(5,5,7,0.12) 65%)" }} />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(5,5,7,0.85) 0%, transparent 58%)" }} />

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-x-0 bottom-0 flex flex-col"
        style={{ padding: "0 5rem 72px 5rem" }}
      >
        <p className="font-mono text-[10px] tracking-[0.42em] uppercase mb-6" style={{ color: "rgba(255,255,255,0.35)" }}>
          Entertainment & Attractions
        </p>

        <h2
          className="font-display font-bold text-white mb-10"
          style={{ fontSize: "clamp(2rem, 4.8vw, 4.6rem)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
        >
          Impossible to Ignore.
        </h2>

        {/* Attraction list */}
        <div className="mb-8" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          {ATTRACTIONS.map((a) => (
            <div
              key={a.n}
              className="flex items-center gap-5"
              style={{ padding: "0.75rem 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
            >
              <span className="font-mono text-[9px] tabular-nums" style={{ color: "rgba(255,255,255,0.25)" }}>{a.n}</span>
              <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-white">{a.label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-8">
          <a href="mailto:sponsorship@americandream.com"
            className="font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300"
            style={{ color: "#00e5ff" }}
          >
            Sponsorship →
          </a>
          <button onClick={onNext}
            className="font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.45)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
          >
            Events →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
