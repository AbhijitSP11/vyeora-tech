/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        viora: {
          bg: "#04081A",
          surface: "#0A1129",
          deep: "#020615",
          ink: "#0F1A3D",
          electric: "#2D8EFF",
          azure: "#1E6BFF",
          cyan: "#5BB8FF",
          ice: "#A8D6FF",
          glow: "#3FA0FF",
          accent: "#0066FF",
        },
      },
      fontFamily: {
        display: ["'Geist'", "system-ui", "sans-serif"],
        sans: ["'Geist'", "system-ui", "sans-serif"],
        serif: ["'Instrument Serif'", "ui-serif", "Georgia", "serif"],
        mono: ["'Geist Mono'", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        "tightest-1": "-0.045em",
        "tightest-2": "-0.055em",
      },
      backgroundImage: {
        "grid-blue":
          "linear-gradient(to right, rgba(45,142,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,142,255,0.07) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(45,142,255,0.25), transparent 60%)",
        "hero-rays":
          "conic-gradient(from 90deg at 50% 50%, rgba(45,142,255,0.0), rgba(45,142,255,0.18), rgba(45,142,255,0.0))",
      },
      boxShadow: {
        glow: "0 0 40px rgba(45,142,255,0.35)",
        "glow-lg": "0 0 80px rgba(45,142,255,0.45)",
        "inner-glow": "inset 0 0 30px rgba(45,142,255,0.15)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spinSlow 30s linear infinite",
      },
    },
  },
  plugins: [],
};
