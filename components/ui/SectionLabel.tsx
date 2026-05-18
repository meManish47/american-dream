"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  variant?: "cyan" | "gold" | "silver";
  animate?: boolean;
}

export function SectionLabel({
  children,
  className,
  variant = "cyan",
  animate = true,
}: SectionLabelProps) {
  const colors = {
    cyan: "text-ad-cyan border-ad-cyan/30 before:bg-ad-cyan",
    gold: "text-ad-gold border-ad-gold/30 before:bg-ad-gold",
    silver: "text-ad-silver border-ad-silver/30 before:bg-ad-silver",
  };

  const label = (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] border px-3 py-1.5",
        "before:content-[''] before:w-3 before:h-px",
        colors[variant],
        className
      )}
    >
      {children}
    </span>
  );

  if (!animate) return label;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {label}
    </motion.div>
  );
}
