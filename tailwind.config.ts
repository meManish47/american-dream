import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "ad-black": "#050507",
        "ad-charcoal": "#0e0e12",
        "ad-graphite": "#1a1a22",
        "ad-deep": "#12121a",
        "ad-silver": "#8a8a9a",
        "ad-muted": "#4a4a5a",
        "ad-white": "#f0f0f5",
        "ad-offwhite": "#d8d8e0",
        "ad-cyan": "#00e5ff",
        "ad-cyan-dim": "#00b8cc",
        "ad-gold": "#c9a84c",
        "ad-gold-light": "#e8c97a",
        "ad-glow": "rgba(0, 229, 255, 0.15)",
        "ad-gold-glow": "rgba(201, 168, 76, 0.15)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-grotesk)", "monospace"],
      },
      fontSize: {
        "10xl": ["10rem", { lineHeight: "0.9" }],
        "9xl": ["8rem", { lineHeight: "0.9" }],
        "8xl": ["6rem", { lineHeight: "0.92" }],
        "7xl": ["4.5rem", { lineHeight: "0.95" }],
        "display-lg": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 5vw, 4.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "section": "clamp(5rem, 10vw, 10rem)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "glow-cyan": "radial-gradient(ellipse at center, rgba(0, 229, 255, 0.15) 0%, transparent 70%)",
        "glow-gold": "radial-gradient(ellipse at center, rgba(201, 168, 76, 0.12) 0%, transparent 70%)",
        "hero-overlay": "linear-gradient(to bottom, rgba(5,5,7,0.3) 0%, rgba(5,5,7,0.6) 50%, rgba(5,5,7,0.95) 100%)",
        "section-fade": "linear-gradient(to bottom, transparent 0%, #050507 100%)",
      },
      animation: {
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "scan-line": "scanLine 8s linear infinite",
        "counter": "counter 2s ease-out forwards",
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scanLine: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100vw)" },
        },
      },
      boxShadow: {
        "cyan-glow": "0 0 30px rgba(0, 229, 255, 0.3), 0 0 60px rgba(0, 229, 255, 0.1)",
        "gold-glow": "0 0 30px rgba(201, 168, 76, 0.3), 0 0 60px rgba(201, 168, 76, 0.1)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "card": "0 20px 60px rgba(0,0,0,0.6), 0 4px 16px rgba(0,0,0,0.4)",
      },
      backdropBlur: {
        "xs": "2px",
      },
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "expo-in": "cubic-bezier(0.7, 0, 0.84, 0)",
        "cinema": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      screens: {
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};

export default config;
