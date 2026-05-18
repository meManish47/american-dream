"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  animate?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  href,
  icon,
  animate = false,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center gap-2.5 font-mono font-medium tracking-widest uppercase transition-all duration-500 cursor-pointer group relative overflow-hidden";

  const variants = {
    primary:
      "bg-ad-cyan text-ad-black hover:bg-ad-cyan-dim border border-ad-cyan/20 shadow-cyan-glow hover:shadow-[0_0_50px_rgba(0,229,255,0.5)]",
    secondary:
      "bg-ad-gold text-ad-black hover:bg-ad-gold-light border border-ad-gold/20 shadow-gold-glow hover:shadow-[0_0_50px_rgba(201,168,76,0.5)]",
    ghost:
      "bg-transparent text-ad-white hover:text-ad-cyan border border-white/10 hover:border-ad-cyan/40 hover:bg-ad-cyan/5",
    outline:
      "bg-transparent text-ad-cyan border border-ad-cyan/40 hover:bg-ad-cyan/10 hover:border-ad-cyan",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-xs",
    md: "px-7 py-3.5 text-xs",
    lg: "px-10 py-4 text-sm",
  };

  const classes = cn(baseClasses, variants[variant], sizes[size], className);

  const Comp = animate ? motion.button : "button";
  const motionProps = animate
    ? {
        variants: fadeInUp,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true },
      }
    : {};

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        <span className="relative z-10 flex items-center gap-2.5">
          {icon && <span className="transition-transform duration-300 group-hover:scale-110">{icon}</span>}
          {children}
        </span>
        <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo-out" />
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...(motionProps as object)}>
      <span className="relative z-10 flex items-center gap-2.5">
        {icon && <span className="transition-transform duration-300 group-hover:scale-110">{icon}</span>}
        {children}
      </span>
      <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo-out" />
    </button>
  );
}
