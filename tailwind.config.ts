import type { Config } from "tailwindcss";

/**
 * Traivend Ausbildungswelt — Design-System.
 * Dark default, Traivend-Orange-DNA. Premium-Refresh: Display-/Mono-Schriften,
 * Glow- & Glass-Schatten, atmosphärische Hintergrund-Layer.
 */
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
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 1px)",
        sm: "calc(var(--radius) - 2px)",
        xl: "0.5rem",
        "2xl": "0.6rem",
        "3xl": "0.7rem",
      },
      fontFamily: {
        display: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["Inter", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px hsl(var(--primary)/0.25), 0 8px 24px -10px hsl(0 0% 0%/0.7)",
        "glow-sm": "0 0 0 1px hsl(var(--primary)/0.25)",
        "glow-lg": "0 8px 24px -8px hsl(0 0% 0%/0.7)",
        "glow-success": "0 0 0 1px hsl(var(--success)/0.3)",
        card: "0 8px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
        elevated: "0 8px 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      backgroundImage: {
        "glow-primary": "radial-gradient(60% 50% at 50% 0%, hsl(var(--primary)/0.16), transparent 70%)",
        sheen: "linear-gradient(180deg, hsl(0 0% 100%/0.06), hsl(0 0% 100%/0))",
      },
      keyframes: {
        "dash-draw": { from: { strokeDashoffset: "1000" }, to: { strokeDashoffset: "0" } },
        "pulse-ring": { "0%,100%": { opacity: "0.4", transform: "scale(1)" }, "50%": { opacity: "0.9", transform: "scale(1.25)" } },
        "flow-dash": { to: { strokeDashoffset: "-1000" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "glow-breathe": { "0%,100%": { opacity: "0.5" }, "50%": { opacity: "1" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: {
        "dash-draw": "dash-draw 2s ease forwards",
        "pulse-ring": "pulse-ring 1.8s ease-in-out infinite",
        "flow-dash": "flow-dash 22s linear infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "glow-breathe": "glow-breathe 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
