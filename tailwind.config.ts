import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        // A quiet practice studio — cool oat paper, exam-booklet ink,
        // one composed slate-teal, and clay reserved strictly for "pressure".
        paper: "#E7E3DA",
        raised: "#F2EFE8",
        ink: "#1B232B",
        "ink-soft": "#48535E",
        "ink-faint": "#7B8088",
        hairline: "#CFC9BD",
        "hairline-soft": "#DCD7CC",
        slate: "#3C5A5C",
        "slate-deep": "#2C4244",
        clay: "#B4583E",
        "clay-soft": "#C97A60",
        sand: "#D8D2C6"
      },
      boxShadow: {
        card: "0 1px 0 rgba(27, 35, 43, 0.04), 0 18px 40px -28px rgba(27, 35, 43, 0.45)",
        lift: "0 1px 0 rgba(27, 35, 43, 0.04), 0 26px 60px -30px rgba(27, 35, 43, 0.55)",
        inset: "inset 0 1px 0 rgba(255, 255, 255, 0.5)"
      },
      fontFamily: {
        sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
        display: ["'Fraunces'", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"]
      },
      letterSpacing: {
        label: "0.22em"
      },
      keyframes: {
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        breathe: {
          "0%, 100%": { transform: "scaleY(0.86)", opacity: "0.65" },
          "50%": { transform: "scaleY(1)", opacity: "1" }
        },
        ticker: {
          "0%": { opacity: "0.25" },
          "100%": { opacity: "1" }
        }
      },
      animation: {
        riseIn: "riseIn 480ms cubic-bezier(0.22, 1, 0.36, 1) both",
        breathe: "breathe 4.6s ease-in-out infinite",
        ticker: "ticker 600ms ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
