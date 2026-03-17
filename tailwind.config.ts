import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Be Vietnam Pro", "system-ui", "sans-serif"],
      },
      colors: {
        bg: {
          DEFAULT: "#0b0d14",
          s1: "#12151f",
          s2: "#181c2a",
          s3: "#1e2235",
        },
        border: "#252a3f",
        text: {
          1: "#e8ecf4",
          2: "#8892aa",
          3: "#4a5270",
        },
        accent: { DEFAULT: "#d97558", light: "#f0a07a" },
        state: {
          red: "#ef4444",
          orange: "#f97316",
          yellow: "#eab308",
          green: "#22c55e",
          purple: "#a855f7",
          blue: "#3b82f6",
        },
      },
      borderRadius: {
        card: "16px",
        pill: "9999px",
        btn: "14px",
      },
      animation: {
        "fade-up": "fadeUp .3s ease forwards",
        "breath-in": "breathIn 4s ease-in-out forwards",
        "breath-out": "breathOut 6s ease-in-out forwards",
        pulse2: "pulse2 2s infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        breathIn: {
          from: { transform: "scale(0.8)" },
          to: { transform: "scale(1.4)" },
        },
        breathOut: {
          from: { transform: "scale(1.4)" },
          to: { transform: "scale(0.8)" },
        },
        pulse2: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: ".5" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
