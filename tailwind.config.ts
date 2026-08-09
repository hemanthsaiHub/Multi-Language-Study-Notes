import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#EEF1F5",
          100: "#DDE2EA",
          300: "#8B93A3",
          500: "#4B5566",
          700: "#232B36",
          800: "#171D26",
          900: "#0F1419"
        },
        amber: {
          400: "#F0B75C",
          500: "#E8A33D",
          600: "#C9822A"
        },
        synapse: {
          400: "#7ED4E0",
          500: "#5EC8D8",
          600: "#3FA6B6"
        },
        leaf: {
          400: "#8AD9AE",
          500: "#6FCF97"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      backgroundImage: {
        "rule-lines":
          "repeating-linear-gradient(to bottom, transparent, transparent 31px, rgba(139,147,163,0.08) 32px)"
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.6)"
      }
    }
  },
  plugins: []
};

export default config;
