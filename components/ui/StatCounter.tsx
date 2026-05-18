"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description?: string;
  className?: string;
  delay?: number;
}

export function StatCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  description,
  className,
  delay = 0,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2200;
    const startTime = performance.now() + delay * 1000;
    let animFrame: number;

    function update(now: number) {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * value));

      if (progress < 1) {
        animFrame = requestAnimationFrame(update);
      }
    }

    animFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animFrame);
  }, [isInView, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      className={cn("group", className)}
    >
      {/* Stat number */}
      <div className="relative">
        <span className="font-mono text-5xl md:text-6xl lg:text-7xl font-bold text-ad-white leading-none tracking-tighter tabular-nums">
          {prefix}
          {count}
          {suffix}
        </span>
        {/* Cyan underline */}
        <motion.div
          className="absolute -bottom-2 left-0 h-px bg-gradient-to-r from-ad-cyan to-transparent"
          initial={{ width: "0%" }}
          animate={isInView ? { width: "60%" } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: delay + 0.4 }}
        />
      </div>

      {/* Label */}
      <p className="mt-4 text-ad-silver text-sm font-mono uppercase tracking-widest">{label}</p>

      {/* Description */}
      {description && (
        <p className="mt-2 text-ad-muted text-sm leading-relaxed max-w-xs">{description}</p>
      )}
    </motion.div>
  );
}
