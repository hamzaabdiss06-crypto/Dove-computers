import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#111417",
          900: "#111417",
          800: "#191d22",
          700: "#22272e",
          600: "#333a43",
          500: "#4b545f",
          400: "#6d7683",
          300: "#98a1ac",
          200: "#c3c9d1",
          100: "#e3e6ea",
        },
        paper: {
          DEFAULT: "#f7f7f4",
          50: "#fbfbf9",
          100: "#f7f7f4",
          200: "#efefeb",
          300: "#e4e4de",
        },
        accent: {
          DEFAULT: "#1f5eff",
          600: "#1a4fd8",
          500: "#1f5eff",
          400: "#4d80ff",
          100: "#e6edff",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.4rem, 5.6vw, 4.6rem)", { lineHeight: "0.96", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2rem, 4.4vw, 3.6rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.6rem, 2.8vw, 2.35rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      maxWidth: {
        shell: "1240px",
      },
      boxShadow: {
        lift: "0 1px 2px rgba(17,20,23,0.04), 0 12px 32px -12px rgba(17,20,23,0.16)",
        panel: "0 1px 0 rgba(17,20,23,0.06), 0 24px 60px -32px rgba(17,20,23,0.28)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
