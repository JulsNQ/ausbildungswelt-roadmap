import * as React from "react";
import { motion } from "framer-motion";
import { BookOpen, MessageCircle, Play, TrendingUp, Sun, Moon } from "lucide-react";

import type { Curriculum, Tier, UserProgress } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { phases } from "@/data/phases";
import { usePhaseProgress } from "@/lib/phase-progress";

export interface ProgressHeaderProps {
  curriculum: Curriculum;
  progress: UserProgress;
  /** Aktuell gewähltes Paket/Tier. */
  tier: Tier;
  /** Umschalter für das Paket/Tier. */
  onTierChange: (tier: Tier) => void;
  onOpenChat: () => void;
  onOpenKB: () => void;
}

export function ProgressHeader({
  progress,
  onOpenChat,
  onOpenKB,
}: ProgressHeaderProps) {
  // Gesamtfortschritt jetzt phasenbasiert (9 Phasen, To-Do-Erledigung).
  const { overallPct, currentPhaseNumber } = usePhaseProgress();
  const pct = overallPct(phases);
  const currentPhase = currentPhaseNumber(phases);
  const totalPhases = phases.length;

  const [isDark, setIsDark] = React.useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : true,
  );
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {
      /* ignore */
    }
    setIsDark(next);
  };

  const handleContinue = () => {
    // "Fortsetzen": Aktuelle Station markieren -> wird vom Host/UI verarbeitet.
    // Wir nutzen das Chat-Panel als Lotsen, falls keine aktive Station gesetzt ist.
    const ev = new CustomEvent("abw:continue", {
      detail: { nodeId: progress.currentNodeId },
    });
    window.dispatchEvent(ev);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[hsl(var(--hairline))] bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {/* Marke (links) */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-glow to-primary text-primary-foreground shadow-glow-sm"
          >
            <TrendingUp className="h-5 w-5" strokeWidth={2.75} />
          </div>
          <div className="flex min-w-0 flex-col gap-1 leading-none">
            <span className="font-display text-sm font-extrabold tracking-wide text-foreground">
              TRAIVEND
            </span>
            <span className="eyebrow text-primary">Ausbildungswelt</span>
          </div>
        </div>

        {/* Gesamtfortschritt (Mitte) – phasenbasiert */}
        <div className="hidden min-w-0 flex-1 items-center gap-3 md:flex">
          <div className="mx-auto min-w-0 max-w-md flex-1">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="eyebrow truncate text-muted-foreground">
                Gesamtfortschritt
              </span>
              <span className="nums shrink-0 text-xs font-semibold text-muted-foreground">
                Phase <span className="text-foreground">{currentPhase}</span>
                <span className="mx-0.5">/</span>
                {totalPhases}
                <span className="ml-2 font-bold text-primary">{pct}%</span>
              </span>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-secondary/70"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              aria-label="Gesamtfortschritt der Ausbildung"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-primary-glow shadow-[0_0_12px_hsl(var(--primary)/0.65)]"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </div>

        {/* Aktionen (rechts) */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          {/* Hell/Dunkel-Umschalter */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Hell/Dunkel umschalten"
            title={isDark ? "Zu Light Mode wechseln" : "Zu Dark Mode wechseln"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[hsl(var(--glass-border))] text-muted-foreground transition hover:bg-[hsl(0_0%_100%/0.05)] hover:text-foreground"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Button
            size="sm"
            variant="default"
            onClick={handleContinue}
            className="gap-1.5"
          >
            <Play className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Fortsetzen</span>
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Roadmap-Lotse öffnen"
            title="Roadmap-Lotse (Chat)"
            onClick={onOpenChat}
            className={cn("text-muted-foreground hover:text-foreground")}
          >
            <MessageCircle className="h-5 w-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Wissensdatenbank öffnen"
            title="Wissensdatenbank"
            onClick={onOpenKB}
            className={cn("text-muted-foreground hover:text-foreground")}
          >
            <BookOpen className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Fortschritt auf kleinen Viewports (unter der Bar) – phasenbasiert */}
      <div className="border-t border-[hsl(var(--hairline))] px-4 py-2.5 md:hidden">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="eyebrow truncate text-muted-foreground">
            Phase {currentPhase} / {totalPhases}
          </span>
          <span className="nums shrink-0 text-xs font-bold text-primary">
            {pct}%
          </span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-secondary/70"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-label="Gesamtfortschritt der Ausbildung"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-primary-glow shadow-[0_0_12px_hsl(var(--primary)/0.65)]"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    </header>
  );
}

export default ProgressHeader;
