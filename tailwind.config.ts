import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surface colors
        surface: {
          primary: "#0A0A0A",
          card: "#141414",
          inverse: "#FFFFFF",
        },
        // Foreground colors
        foreground: {
          primary: "#FFFFFF",
          muted: "#71717A",
          inverse: "#0A0A0A",
        },
        // Border colors
        border: {
          subtle: "#1A1A1A",
          DEFAULT: "#27272A",
        },
        // Accent colors
        accent: {
          primary: "#A855F7",
          cyan: "#22D3EE",
          magenta: "#EC4899",
          yellow: "#FACC15",
          lime: "#D4E157",
          blue: "#3B82F6",
          orange: "#F97316",
          red: "#DC2626",
        },
      },
      fontFamily: {
        anton: ["var(--font-anton)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        geist: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        hero: ["72px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-1": ["120px", { lineHeight: "1", letterSpacing: "-0.02em" }],
        h1: ["48px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        h2: ["36px", { lineHeight: "1.25" }],
        h3: ["24px", { lineHeight: "1.3" }],
        body: ["16px", { lineHeight: "1.6" }],
        caption: ["14px", { lineHeight: "1.5" }],
        small: ["12px", { lineHeight: "1.4" }],
      },
      spacing: {
        xs: "8px",
        sm: "16px",
        md: "24px",
        lg: "32px",
        xl: "48px",
        "2xl": "64px",
        "3xl": "96px",
      },
      borderRadius: {
        none: "0",
        sm: "4px",
        DEFAULT: "8px",
        lg: "8px",
        xl: "12px",
        "2xl": "16px",
        full: "9999px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        "slide-left": "slideLeft 0.6s ease-out forwards",
        "slide-right": "slideRight 0.6s ease-out forwards",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideLeft: {
          "0%": { opacity: "0", transform: "translateX(50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        glow: {
          "0%": { filter: "drop-shadow(0 0 20px rgba(168, 85, 247, 0.3))" },
          "100%": { filter: "drop-shadow(0 0 40px rgba(168, 85, 247, 0.6))" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(180deg, rgba(10,10,10,1) 0%, rgba(10,10,10,0) 50%, rgba(10,10,10,0.8) 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(168, 85, 247, 0.3)",
        "glow-cyan": "0 0 40px rgba(34, 211, 238, 0.3)",
        "glow-magenta": "0 0 40px rgba(236, 72, 153, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
