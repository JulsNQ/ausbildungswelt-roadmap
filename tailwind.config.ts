import type { Config } from "tailwindcss";

/** Tokens 1:1 aus ausbildungswelt.traivend.com (shadcn HSL-Variablen, Dark default). */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        "background-secondary": "hsl(var(--background-secondary))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          glow: "hsl(var(--primary-glow))",
          foreground: "hsl(var(--primary-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          elevated: "hsl(var(--card-elevated))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        success: { DEFAULT: "hsl(var(--success))", glow: "hsl(var(--success-glow))", foreground: "hsl(var(--success-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        // Wege-Farben (Track-Linien)
        weg: {
          scalping: "#f6a823",
          intraday: "#38bdf8",
          dominik: "#34d399",
          bias: "#a78bfa",
          mastermind: "#f472b6",
        },
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
      fontFamily: { sans: ["Inter", "system-ui", "-apple-system", "sans-serif"] },
      keyframes: {
        "dash-draw": { from: { strokeDashoffset: "1000" }, to: { strokeDashoffset: "0" } },
        "pulse-ring": { "0%,100%": { opacity: "0.4", transform: "scale(1)" }, "50%": { opacity: "0.9", transform: "scale(1.25)" } },
      },
      animation: { "dash-draw": "dash-draw 2s ease forwards", "pulse-ring": "pulse-ring 1.8s ease-in-out infinite" },
    },
  },
  plugins: [],
} satisfies Config;
