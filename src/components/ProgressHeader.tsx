"use client";

// Top-Nav im echten ausbildungswelt.traivend.com-Look: echtes Logo + Wortmarke,
// Navigationslinks, Gamification-Chips (Level / XP / Streak), Wissens-/Lotse- und
// Theme-Icons, Upgrade-Pill und Avatar. Light/Dark umschaltbar. Mobil: Dropdown-Menü.

import { useState } from "react";
import { Flame, MessageCircle, BookOpen, Crown, Sun, Moon, Menu, X } from "lucide-react";
import type { Curriculum, Tier, UserProgress } from "@/types";
import { cn } from "@/lib/utils";

export interface ProgressHeaderProps {
  curriculum: Curriculum;
  progress: UserProgress;
  tier: Tier;
  onTierChange: (tier: Tier) => void;
  onOpenChat: () => void;
  onOpenKB: () => void;
}

const NAV = ["Dashboard", "Ausbildung", "Wissen", "Events", "Mentoring", "Community", "Sonstiges"];

// Gamification-Optik (Demo-Werte – echte Zahlen kommen später aus der Plattform).
const LEVEL = 5;
const XP = "2.459";
const STREAK = 5;

export function ProgressHeader({ tier, onTierChange, onOpenChat, onOpenKB }: ProgressHeaderProps) {
  const tierActive = tier !== "beide";
  const tierLabel = tier === "excellence" ? "Excellence" : tier === "mastermind" ? "Mastermind" : "Upgrade";
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : true,
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* ignore */ }
    setIsDark(next);
  };

  const logoSrc = isDark ? "/traivend-icon.png" : "/traivend-icon-light.png";
  // Demo-Toggle: beide → Mastermind → Excellence → beide (im Host kommt der Tier real).
  const toggleTier = () => onTierChange(tier === "beide" ? "mastermind" : tier === "mastermind" ? "excellence" : "beide");

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#" aria-label="Traivend Ausbildungswelt">
          <img src={logoSrc} alt="Traivend" />
          <span className="word">
            <span className="mark">TRAIVEND</span>
            <span className="sub">AUSBILDUNGSWELT</span>
          </span>
        </a>

        <nav className="nav" aria-label="Hauptnavigation">
          {NAV.map((item) => (
            <a key={item} href="#" className={item === "Ausbildung" ? "active" : undefined}>{item}</a>
          ))}
        </nav>

        <div className="gam">
          <span className="lvl desktop-only" title={`Level ${LEVEL}`}>{LEVEL}</span>
          <span className="chip desktop-only" title="Erfahrungspunkte"><span className="k">XP</span><span className="v">{XP}</span></span>
          <span className="chip desktop-only" title="Lern-Serie"><Flame className="h-3.5 w-3.5" style={{ color: "var(--tv-orange)" }} /> <span className="v">{STREAK}</span></span>

          <button className="iconbtn" onClick={toggleTheme} aria-label={isDark ? "Light Mode aktivieren" : "Dark Mode aktivieren"} title={isDark ? "Light Mode" : "Dark Mode"}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button className="iconbtn desktop-only" onClick={onOpenKB} aria-label="Wissensdatenbank" title="Wissensdatenbank"><BookOpen className="h-4 w-4" /></button>
          <button className="iconbtn desktop-only" onClick={onOpenChat} aria-label="Roadmap-Lotse" title="Roadmap-Lotse"><MessageCircle className="h-4 w-4" /></button>

          <button className="upgrade desktop-only" onClick={toggleTier} title={tierActive ? `${tierLabel} aktiv – klicken zum Wechseln` : "Auf Mastermind upgraden"}>
            {tierActive ? <><Crown className="mr-1 inline h-3.5 w-3.5" /> {tierLabel}</> : "Upgrade"}
          </button>
          <span className="avatar desktop-only" title="Profil">JG</span>

          <button className="iconbtn mobile-only" onClick={() => setMenuOpen((o) => !o)} aria-label="Menü" aria-expanded={menuOpen}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobiles Dropdown-Menü */}
      <div className={cn("mobile-menu", menuOpen && "open")}>
        <div className="mobile-menu-inner">
          <div className="mm-gam">
            <span className="chip"><span className="k">LVL</span><span className="v">{LEVEL}</span></span>
            <span className="chip"><span className="k">XP</span><span className="v">{XP}</span></span>
            <span className="chip"><Flame className="h-3.5 w-3.5" style={{ color: "var(--tv-orange)" }} /> <span className="v">{STREAK}</span></span>
          </div>
          {NAV.map((item) => (
            <a key={item} href="#" className={item === "Ausbildung" ? "active" : undefined} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <div className="mm-divider" />
          <button className="mm" onClick={() => { onOpenKB(); setMenuOpen(false); }}><BookOpen className="h-4 w-4" /> Wissensdatenbank</button>
          <button className="mm" onClick={() => { onOpenChat(); setMenuOpen(false); }}><MessageCircle className="h-4 w-4" /> Roadmap-Lotse</button>
          <button className="mm-upgrade" onClick={() => { toggleTier(); setMenuOpen(false); }}>
            {tierActive ? <><Crown className="mr-1 inline h-3.5 w-3.5" /> {tierLabel} aktiv</> : "Auf Mastermind upgraden"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default ProgressHeader;
