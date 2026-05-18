"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChapterProps } from "@/lib/chapters";

const TIERS = [
  {
    tier: "Title Partner",
    tagline: "The apex of visibility.",
    detail: "Naming rights. 100M+ annual impressions. Dedicated brand pavilion. Category exclusivity. National co-branded campaigns.",
    accent: "text-ad-gold",
  },
  {
    tier: "Premier Partner",
    tagline: "Category-leading presence.",
    detail: "Branded zone association. 40M+ annual impressions. On-site activation. Seasonal campaign rights. VIP hospitality.",
    accent: "text-ad-white",
  },
  {
    tier: "Associate Partner",
    tagline: "Strategic market alignment.",
    detail: "Event or attraction sponsorship. 15M+ impressions. Co-branded content. Quarterly activation opportunities.",
    accent: "text-ad-silver",
  },
];

export function SponsorshipChapter({ onNext }: ChapterProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-ad-black">

      {/* ── Left half: activation image ──────────── */}
      <div className="absolute inset-y-0 right-0 w-full md:w-1/2">
        <Image
          src="/images/sponsorship.png"
          alt="Brand activation at American Dream"
          fill
          className="object-cover object-center"
          sizes="50vw"
          quality={90}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to left, transparent 0%, rgba(5,5,7,0.5) 60%, rgba(5,5,7,1) 100%)" }} />
      </div>

      {/* ── Content — left side ───────────────────── */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-14 lg:px-20 pt-20 pb-24 md:max-w-[58%]">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted"
        >
          Sponsorship
        </motion.p>

        <div className="overflow-hidden mb-2">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
          >
            Own the
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-14">
          <motion.h2
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="font-display font-bold text-ad-silver leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
          >
            Conversation.
          </motion.h2>
        </div>

        {/* Tiers — editorial table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="border-t border-white/[0.06] mb-10"
        >
          {TIERS.map((t, i) => (
            <div
              key={t.tier}
              className="py-5 border-b border-white/[0.06]"
            >
              <div className="flex items-baseline gap-4 mb-2">
                <span className="font-mono text-[9px] text-ad-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className={`font-display text-base md:text-xl font-bold ${t.accent}`}>{t.tier}</span>
                <span className="hidden md:block font-mono text-[9px] text-ad-muted">— {t.tagline}</span>
              </div>
              <p className="pl-8 text-ad-muted text-sm leading-relaxed">{t.detail}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="flex items-center gap-6"
        >
          <a
            href="mailto:sponsorship@americandream.com"
            className="group px-8 py-4 bg-ad-white text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-ad-cyan transition-colors duration-500 inline-flex items-center gap-3"
          >
            Sponsorship Deck
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
          <button
            onClick={onNext}
            className="group font-mono text-[11px] uppercase tracking-[0.2em] text-ad-silver hover:text-ad-white transition-colors duration-400 flex items-center gap-2"
          >
            Leasing <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
