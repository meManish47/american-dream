"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { FadeIn, StaggerChildren, StaggerChild } from "@/components/motion/FadeIn";
import { VENUES } from "@/lib/constants";

export function VenuesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="venues" className="relative bg-ad-deep py-32 md:py-44 overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ad-cyan/30 to-transparent" />

      {/* Ambient */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-ad-cyan/4 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-ad-gold/4 blur-[100px] rounded-full" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="mb-20">
          <SectionLabel variant="cyan">Venue Modules</SectionLabel>
          <div className="mt-8 grid md:grid-cols-2 gap-8 items-end">
            <FadeIn>
              <h2 className="font-display text-display-lg font-bold text-ad-white leading-[0.9] tracking-tight">
                The Stage for
                <br />
                <span className="text-ad-cyan">Every Moment.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-ad-silver text-lg leading-relaxed">
                American Dream hosts world-class events across a portfolio of purpose-built 
                venues. From intimate award ceremonies to 5,000-person arena events.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Expandable venue cards */}
        <StaggerChildren className="space-y-3">
          {VENUES.map((venue, i) => (
            <StaggerChild key={venue.id}>
              <motion.div
                layout
                className="border border-white/5 bg-ad-charcoal/40 overflow-hidden hover:border-white/10 transition-colors duration-300"
              >
                {/* Card header (always visible) */}
                <button
                  onClick={() => toggle(venue.id)}
                  className="w-full flex items-center justify-between px-8 py-7 text-left group"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-2xl font-bold text-ad-white/10 group-hover:text-ad-white/20 transition-colors">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl md:text-2xl font-bold text-ad-white group-hover:text-ad-cyan transition-colors duration-300">
                        {venue.label}
                      </h3>
                      <p className="font-mono text-xs text-ad-muted mt-1 uppercase tracking-widest">
                        Capacity: {venue.capacity}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedId === venue.id ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 border border-white/10 flex items-center justify-center text-ad-silver group-hover:border-ad-cyan/30 group-hover:text-ad-cyan transition-all duration-300 shrink-0"
                  >
                    +
                  </motion.div>
                </button>

                {/* Expandable content */}
                <AnimatePresence initial={false}>
                  {expandedId === venue.id && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="grid lg:grid-cols-2 gap-0">
                        {/* Image */}
                        <div className="relative h-64 lg:h-80 overflow-hidden">
                          <Image
                            src={venue.image}
                            alt={venue.label}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ad-charcoal/80 lg:block hidden" />
                          <div className="absolute inset-0 bg-gradient-to-t from-ad-charcoal to-transparent lg:hidden" />
                        </div>

                        {/* Details */}
                        <div className="px-8 md:px-12 py-10 border-t border-white/5">
                          <p className="text-ad-silver leading-relaxed mb-8">{venue.description}</p>

                          <div className="grid grid-cols-2 gap-3 mb-8">
                            {venue.specs.map((spec) => (
                              <div key={spec} className="flex items-start gap-2 text-sm text-ad-silver">
                                <span className="text-ad-cyan text-xs mt-0.5 shrink-0">✦</span>
                                {spec}
                              </div>
                            ))}
                          </div>

                          <div className="flex gap-3">
                            <Button variant="primary" href="mailto:venues@americandream.com">
                              Request Info
                            </Button>
                            <Button variant="ghost" href="#events">
                              View Events
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </StaggerChild>
          ))}
        </StaggerChildren>

        {/* Bottom CTA */}
        <FadeIn className="mt-20 text-center">
          <div className="max-w-lg mx-auto">
            <p className="font-mono text-xs uppercase tracking-widest text-ad-muted mb-4">
              Custom Venue Solutions
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-ad-white mb-4">
              Don't See What You Need?
            </h3>
            <p className="text-ad-silver mb-8">
              Our venue team specializes in custom solutions for unique event requirements. 
              We'll find your perfect space.
            </p>
            <Button variant="primary" size="lg" href="mailto:venues@americandream.com">
              Speak to Our Venue Team
            </Button>
          </div>
        </FadeIn>
      </div>

      {/* Footer section */}
      <div className="relative mt-32 border-t border-white/5 pt-16 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-sm font-bold text-ad-white uppercase tracking-widest mb-4">
              American Dream
            </h4>
            <p className="text-ad-muted text-sm leading-relaxed mb-6">
              The Western Hemisphere's most extraordinary entertainment and retail destination. 
              East Rutherford, NJ — 10 minutes from Manhattan.
            </p>
            <div className="flex gap-4">
              {["Leasing", "Sponsorship", "Events", "Press"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-mono text-[10px] uppercase tracking-widest text-ad-muted hover:text-ad-cyan transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact columns */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ad-cyan mb-4">Leasing</p>
            <a href="mailto:leasing@americandream.com" className="text-ad-silver text-sm hover:text-ad-white transition-colors">
              leasing@americandream.com
            </a>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ad-gold mb-4">Partnerships</p>
            <a href="mailto:partnerships@americandream.com" className="text-ad-silver text-sm hover:text-ad-white transition-colors">
              partnerships@americandream.com
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-ad-muted uppercase tracking-widest">
            © {new Date().getFullYear()} American Dream. All rights reserved.
          </p>
          <p className="font-mono text-[10px] text-ad-muted uppercase tracking-widest">
            East Rutherford, NJ 07073
          </p>
        </div>
      </div>
    </section>
  );
}
