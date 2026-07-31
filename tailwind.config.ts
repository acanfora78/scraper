import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#050807",
          50: "#0a100d",
          100: "#0d1512",
          200: "#111c18",
        },
        padel: {
          50: "#eafff2",
          100: "#c7ffdf",
          200: "#95ffc4",
          300: "#5bffa3",
          400: "#2bfa87",
          500: "#0fe873",
          600: "#06c25c",
          700: "#08974a",
          800: "#0c773e",
          900: "#0d6236",
          950: "#02371c",
        },
        ivory: "#f4f1ea",
        smoke: "#8a938f",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at center, rgba(15,232,115,0.15) 0%, rgba(5,8,7,0) 70%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(15,232,115,0.35)",
        "glow-sm": "0 0 18px rgba(15,232,115,0.28)",
        "glow-lg": "0 0 90px rgba(15,232,115,0.4)",
        edge: "inset 0 1px 0 0 rgba(255,255,255,0.06)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 3.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "spin-slow": "spin-slow 18s linear infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
