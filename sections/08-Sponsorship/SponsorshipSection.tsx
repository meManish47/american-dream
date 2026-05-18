"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";

// ── Partnership storytelling, NOT pricing cards ──────────────────
const TIERS = [
  {
    id: "title",
    tier: "Title Partner",
    tagline: "The apex of visibility.",
    details: [
      "Naming rights on a premier venue or attraction",
      "100M+ annual impressions across all channels",
      "Dedicated on-site brand pavilion, year-round",
      "Exclusive category lock-out",
      "Co-branded national marketing campaigns",
    ],
    accent: "ad-gold",
  },
  {
    id: "premier",
    tier: "Premier Partner",
    tagline: "Category-leading presence.",
    details: [
      "Branded zone or attraction association",
      "40M+ annual impressions",
      "On-site activation space + seasonal rights",
      "Social & digital integration",
      "VIP event hospitality package",
    ],
    accent: "ad-white",
  },
  {
    id: "associate",
    tier: "Associate Partner",
    tagline: "Strategic market alignment.",
    details: [
      "Event or attraction sponsorship",
      "15M+ targeted impressions",
      "Co-branded content + quarterly activations",
      "Digital + on-site presence",
    ],
    accent: "ad-silver",
  },
];

export function SponsorshipSection() {
  return (
    <section id="sponsorship" className="relative bg-ad-black">

      {/* ── Full-bleed activation image ────────────────── */}
      <div className="relative h-[75vh] min-h-[500px] overflow-hidden">
        <Image
          src="/images/sponsorship.png"
          alt="Brand activation at American Dream"
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,5,7,0.2) 0%, transparent 30%, rgba(5,5,7,1) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,5,7,0.8) 0%, transparent 55%)" }} />

        {/* Label + headline on image */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pb-20 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-ad-muted">
                Sponsorship & Partnership
              </p>
              <h2
                className="font-display font-bold text-ad-white leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
              >
                Own the
                <br />
                Conversation.
              </h2>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Partnership narrative ──────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 py-28">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <FadeIn>
              <p className="text-ad-silver text-xl leading-relaxed">
                Partner with American Dream to reach 3M+ annual visitors 
                in a premium, distraction-free environment. 
                Category-exclusive. Immersive. Measurable.
              </p>
            </FadeIn>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <FadeIn delay={0.15}>
              <div className="flex gap-12">
                {[
                  { v: "100M+", l: "Impressions / Title" },
                  { v: "3M+", l: "Physical Visitors" },
                ].map(({ v, l }) => (
                  <div key={l}>
                    <p className="font-mono text-4xl font-bold text-ad-white">{v}</p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.3em] text-ad-muted">{l}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* ── Partnership tiers — editorial table ────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pb-20">
        <div className="border-t border-white/[0.06]">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="grid md:grid-cols-12 gap-6 py-14 border-b border-white/[0.06] group"
            >
              {/* Tier name */}
              <div className="md:col-span-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-ad-muted mb-3">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3
                  className={`font-display text-2xl md:text-3xl font-bold leading-tight ${
                    t.accent === "ad-gold"
                      ? "text-ad-gold"
                      : t.accent === "ad-silver"
                      ? "text-ad-silver"
                      : "text-ad-white"
                  }`}
                >
                  {t.tier}
                </h3>
                <p className="mt-2 font-mono text-xs text-ad-muted">{t.tagline}</p>
              </div>

              {/* Details list */}
              <div className="md:col-span-6 md:col-start-5">
                <ul className="space-y-3">
                  {t.details.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-ad-silver text-sm leading-relaxed">
                      <span className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${
                        t.accent === "ad-gold" ? "bg-ad-gold" : "bg-ad-white/30"
                      }`} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="md:col-span-2 md:col-start-12 flex md:justify-end md:items-start pt-1">
                <a
                  href="mailto:sponsorship@americandream.com"
                  className={`group/link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 ${
                    t.accent === "ad-gold"
                      ? "text-ad-gold hover:text-ad-gold-light"
                      : "text-ad-silver hover:text-ad-white"
                  }`}
                >
                  Enquire
                  <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Closing statement ─────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-14 lg:px-20 pb-40">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <p
              className="font-display font-bold text-ad-white leading-tight max-w-2xl"
              style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
            >
              "The most valuable audience, in the most extraordinary 
              <span className="text-ad-silver"> environment in North America."</span>
            </p>
            <a
              href="mailto:sponsorship@americandream.com"
              className="shrink-0 px-10 py-4 bg-ad-white text-ad-black font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-ad-cyan transition-colors duration-500"
            >
              Sponsorship Deck
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
