"use client";

import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAPTERS } from "@/lib/chapters";
import { TopNav } from "@/components/navigation/TopNav";
import { ChapterNav } from "@/components/navigation/ChapterNav";
import { ChapterMenu } from "@/components/navigation/ChapterMenu";

// ── Lazy-loaded chapters ──────────────────────────────────────────
const ChapterComponents = [
  lazy(() => import("@/chapters/00-Intro").then((m) => ({ default: m.IntroChapter }))),
  lazy(() => import("@/chapters/01-About").then((m) => ({ default: m.AboutChapter }))),
  lazy(() => import("@/chapters/02-RetailLuxury").then((m) => ({ default: m.RetailLuxuryChapter }))),
  lazy(() => import("@/chapters/03-Dining").then((m) => ({ default: m.DiningChapter }))),
  lazy(() => import("@/chapters/04-Entertainment").then((m) => ({ default: m.EntertainmentChapter }))),
  lazy(() => import("@/chapters/05-Events").then((m) => ({ default: m.EventsChapter }))),
  lazy(() => import("@/chapters/06-Leasing").then((m) => ({ default: m.LeasingChapter }))),
];

// ── Pure crossfade — Apple-level restraint ────────────────────────
const variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.55, ease: "easeOut" as const } },
  exit:  { opacity: 0, transition: { duration: 0.3,  ease: "easeIn" as const  } },
};

export default function Page() {
  const [current, setCurrent]     = useState(0);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [locked, setLocked]       = useState(false);

  const goTo = useCallback((idx: number) => {
    if (locked || idx === current || idx < 0 || idx >= CHAPTERS.length) return;
    setLocked(true);
    setCurrent(idx);
    setMenuOpen(false);
    setTimeout(() => setLocked(false), 750);
  }, [current, locked]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (menuOpen && e.key === "Escape") { setMenuOpen(false); return; }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
      if (e.key === "ArrowLeft"  || e.key === "ArrowUp")   prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev, menuOpen]);

  const Chapter = ChapterComponents[current];

  return (
    <main className="fixed inset-0 bg-ad-black overflow-hidden">

      {/* ── Chapter content ───────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <Suspense fallback={
            <div className="h-full w-full flex items-center justify-center">
              <div className="w-px h-12 bg-ad-cyan/20 animate-pulse" />
            </div>
          }>
            <Chapter onNext={next} onNavigate={goTo} />
          </Suspense>
        </motion.div>
      </AnimatePresence>

      {/* ── Apple-style topnav (always visible) ─── */}
      <TopNav
        chapters={CHAPTERS}
        current={current}
        onNavigate={goTo}
      />

      {/* ── Bottom progress dots + prev/next ─────── */}
      <ChapterNav
        current={current}
        total={CHAPTERS.length}
        hasPrev={current > 0}
        hasNext={current < CHAPTERS.length - 1}
        onPrev={prev}
        onNext={next}
        onDotClick={goTo}
      />

      {/* ── Fullscreen menu (mobile + power users) ── */}
      <ChapterMenu
        open={menuOpen}
        chapters={CHAPTERS}
        current={current}
        onNavigate={goTo}
        onClose={() => setMenuOpen(false)}
      />

    </main>
  );
}
