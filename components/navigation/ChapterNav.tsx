"use client";

import { motion } from "framer-motion";

interface ChapterNavProps {
  current: number;
  total: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onDotClick: (i: number) => void;
}

export function ChapterNav({ current, total, hasPrev, hasNext, onPrev, onNext, onDotClick }: ChapterNavProps) {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between"
      style={{ height: "52px", padding: "0 2.5rem" }}
    >
      {/* Prev */}
      <button
        onClick={onPrev}
        disabled={!hasPrev}
        aria-label="Previous"
        className="font-mono text-[10px] tracking-[0.2em] text-ad-muted hover:text-ad-white transition-colors duration-300 disabled:opacity-0 disabled:pointer-events-none"
      >
        ← Prev
      </button>

      {/* Dots */}
      <div className="flex items-center gap-2.5">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            onClick={() => onDotClick(i)}
            aria-label={`Chapter ${i}`}
            className="flex items-center justify-center w-5 h-5"
          >
            <motion.span
              className="block rounded-full"
              animate={{
                width:  i === current ? 18 : 4,
                height: 4,
                backgroundColor: i === current ? "#00e5ff" : "#2a2a3a",
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </button>
        ))}
      </div>

      {/* Next */}
      <button
        onClick={onNext}
        disabled={!hasNext}
        aria-label="Next"
        className="font-mono text-[10px] tracking-[0.2em] text-ad-silver hover:text-ad-white transition-colors duration-300 disabled:opacity-0 disabled:pointer-events-none"
      >
        Next →
      </button>
    </div>
  );
}
