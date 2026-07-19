import type { Config } from "tailwindcss";

// Design tokens for FinishMatch
// Primary: #5B3DF5 (violet — trust + premium craftsmanship)
// Secondary: #FFFFFF
// Accent surface: #F5F7FA
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#5B3DF5",
          50: "#F1EEFE",
          100: "#E4DEFD",
          200: "#C9BCFB",
          300: "#AD9BF9",
          400: "#8F79F7",
          500: "#5B3DF5",
          600: "#4A2CE0",
          700: "#3B22B3",
          800: "#2C1986",
          900: "#1E1159",
        },
        ink: {
          DEFAULT: "#14121F",
          light: "#585470",
        },
        surface: "#F5F7FA",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(20, 18, 31, 0.04), 0 8px 24px rgba(20, 18, 31, 0.06)",
        softer: "0 1px 3px rgba(20, 18, 31, 0.04), 0 4px 12px rgba(20, 18, 31, 0.04)",
        glow: "0 8px 40px rgba(91, 61, 245, 0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "draw": {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "float": "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
