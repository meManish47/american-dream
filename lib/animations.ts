import { Variants } from "framer-motion";

// ─── Easing Functions ───────────────────────────────────────────────────────
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_CINEMA = [0.25, 0.46, 0.45, 0.94] as const;
export const EASE_IN_EXPO = [0.7, 0, 0.84, 0] as const;

// ─── Shared Transition Presets ───────────────────────────────────────────────
export const transitionBase = {
  duration: 0.8,
  ease: EASE_EXPO,
};

export const transitionSlow = {
  duration: 1.2,
  ease: EASE_EXPO,
};

export const transitionFast = {
  duration: 0.5,
  ease: EASE_CINEMA,
};

// ─── Motion Variants ─────────────────────────────────────────────────────────

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitionBase },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: transitionBase },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: transitionBase },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: transitionBase },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: transitionBase },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: transitionSlow },
};

export const slideUpReveal: Variants = {
  hidden: { opacity: 0, y: 80, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: EASE_EXPO },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

export const letterReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.7, ease: EASE_EXPO },
  },
};

export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.4, ease: EASE_CINEMA },
  },
};

export const cardHover = {
  rest: { scale: 1, transition: { duration: 0.4, ease: EASE_EXPO } },
  hover: { scale: 1.02, transition: { duration: 0.4, ease: EASE_EXPO } },
};

export const glowHover = {
  rest: { boxShadow: "0 0 0px rgba(0, 229, 255, 0)" },
  hover: { boxShadow: "0 0 40px rgba(0, 229, 255, 0.3), 0 0 80px rgba(0, 229, 255, 0.1)" },
};

// ─── Parallax Config ─────────────────────────────────────────────────────────
export const parallaxSlow = { speed: 0.3 };
export const parallaxMedium = { speed: 0.5 };
export const parallaxFast = { speed: 0.7 };

// ─── Viewport config ─────────────────────────────────────────────────────────
export const viewportOnce = { once: true, margin: "-100px" };
export const viewportRepeat = { once: false, margin: "-100px" };
