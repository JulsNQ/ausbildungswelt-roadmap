"use client";

// Detailkarte einer gewählten Phase: Outcome, Theorie, Praxis, To-Dos,
// Tutorial-Timing, Mini-Knowledge-Graph und Vor/Zurück.
// Wird sowohl von der Stepper- als auch von der Metro-Ansicht genutzt.

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, ChevronLeft, Film, Target, Trophy, Clock,
  Network, ArrowRight, ArrowLeft, Layers, ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { phases, type LeitfadenPhase } from "@/data/phases";
import { phaseExtras } from "@/data/phase-extras";
import { usePhaseProgress } from "@/lib/phase-progress";
import { PhaseIcon, ProgressRing } from "@/components/phase-ui";
import TheoryList from "@/components/TheoryList";

interface PhaseDetailCardProps {
  phase: LeitfadenPhase;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onJumpToPhase?: (n: number) => void;
  /** Öffnet ein Modul/Video im Detail-Modal (an TheoryList durchgereicht). */
  onOpenModule?: (nodeId: string) => void;
}

/** Flache, deduplizierte Liste aller Module einer Phase (für den Graph). */
function phaseModules(phase: LeitfadenPhase): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const g of phase.theory) {
    for (const m of g.modules) {
      if (!seen.has(m)) { seen.add(m); out.push(m); }
    }
  }
  return out;
}

export default function PhaseDetailCard({ phase, total, onPrev, onNext, onJumpToPhase, onOpenModule }: PhaseDetailCardProps) {
  const prog = usePhaseProgress();
  const [descOpen, setDescOpen] = useState(false);
  useEffect(() => { setDescOpen(false); }, [phase.number]);

  const extra = phaseExtras[phase.number];
  const prev = phases.find((p) => p.number === phase.number - 1);
  const next = phases.find((p) => p.number === phase.number + 1);
  const mods = phaseModules(phase);
  const modsShown = mods.slice(0, 14);
  const modsMore = mods.length - modsShown.length;

  return (
    <AnimatePresence mode="wait">
      <motion.div key={phase.number} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong relative overflow-hidden rounded-3xl p-5 sm:p-7">
        {/* dezenter Top-Glow */}
        <div aria-hidden className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[70%] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        {/* Kopf */}
        <div className="relative flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/20 to-primary/5 text-primary">
            <PhaseIcon n={phase.number} className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="eyebrow text-primary">Phase {phase.number} / {total}</div>
            <h3 className="mt-1.5 font-display text-xl font-extrabold leading-tight tracking-tight text-foreground sm:text-2xl">{phase.title}</h3>
            {phase.goal && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{phase.goal}</p>}
          </div>
          <ProgressRing pct={prog.phaseDonePct(phase)} />
        </div>

        {/* Outcome – Was du danach kannst */}
        {extra?.outcome && (
          <div className="relative mt-5 flex items-start gap-3 rounded-2xl border border-success/25 bg-success/5 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
              <Trophy className="h-4 w-4" />
            </span>
            <div>
              <div className="eyebrow text-success">Was du danach kannst</div>
              <p className="mt-1 text-sm leading-relaxed text-foreground">{extra.outcome}</p>
            </div>
          </div>
        )}

        {/* Zwei Spalten */}
        <div className="relative mt-5 grid gap-4 lg:grid-cols-2">
          {/* Theorie */}
          <div className="rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-[hsl(var(--hairline))] pb-3 text-sm font-bold text-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary"><Film className="h-3.5 w-3.5" /></span>
              Das schaust du <span className="font-normal text-muted-foreground">· Theorie</span>
            </div>
            {phase.theory.length ? <TheoryList groups={phase.theory} onOpenModule={onOpenModule} /> : <p className="text-sm text-muted-foreground">In dieser Phase keine neuen Videos — Fokus liegt auf der Praxis.</p>}
            {extra?.timingNote && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] p-3">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <div>
                  <div className="eyebrow text-primary">Reihenfolge & wann</div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{extra.timingNote}</p>
                </div>
              </div>
            )}
          </div>

          {/* Praxis */}
          <div className="rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-[hsl(var(--hairline))] pb-3 text-sm font-bold text-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary"><Target className="h-3.5 w-3.5" /></span>
              Das machst du <span className="font-normal text-muted-foreground">· Praxis</span>
            </div>
            {phase.practiceIntro && (
              <>
                <p className={cn("text-sm leading-relaxed text-muted-foreground", !descOpen && "line-clamp-3")}>{phase.practiceIntro}</p>
                {phase.practiceIntro.length > 180 && (
                  <button onClick={() => setDescOpen((o) => !o)} className="mt-1 text-xs font-semibold text-primary transition hover:text-primary-glow">{descOpen ? "weniger anzeigen" : "mehr anzeigen"}</button>
                )}
              </>
            )}
            {phase.practiceLists?.map((l, li) => (
              <div key={li} className="mt-3">
                <div className="eyebrow mb-2 text-muted-foreground">{l.heading}</div>
                <ul className="space-y-1">
                  {l.items.map((it, ii) => (
                    <li key={ii} className="flex items-start gap-2 text-[13px] leading-relaxed text-foreground/90">
                      <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Hilfsmittel & Tools – externe Ressourcen dieser Phase. */}
            {phase.resources && phase.resources.length > 0 && (
              <div className="mt-4">
                <div className="eyebrow mb-2 text-muted-foreground">Hilfsmittel & Tools</div>
                <div className="flex flex-wrap gap-1.5">
                  {phase.resources.map((r, ri) =>
                    r.url.startsWith("#") ? (
                      <span
                        key={ri}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] px-2.5 py-1 text-[11px] text-muted-foreground"
                      >
                        {r.label} · Link folgt
                      </span>
                    ) : (
                      <a
                        key={ri}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-[11px] text-foreground transition hover:border-primary/50 hover:text-primary"
                      >
                        <ExternalLink className="h-3 w-3 shrink-0" />
                        {r.label}
                      </a>
                    )
                  )}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Mini-Knowledge-Graph: baut auf / schaltet frei / enthaltene Module */}
        <div className="relative mt-4 rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary"><Network className="h-3.5 w-3.5" /></span>
            Einordnung <span className="font-normal text-muted-foreground">· was gehört dazu?</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              disabled={!prev}
              onClick={() => prev && onJumpToPhase?.(prev.number)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-3 py-2 text-xs font-medium text-foreground transition enabled:hover:border-primary/50 enabled:hover:text-primary disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="text-muted-foreground">Baut auf:</span>
              {prev ? `Phase ${prev.number} · ${prev.title}` : "Start der Ausbildung"}
            </button>
            <button
              disabled={!next}
              onClick={() => next && onJumpToPhase?.(next.number)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-3 py-2 text-xs font-medium text-foreground transition enabled:hover:border-primary/50 enabled:hover:text-primary disabled:opacity-40"
            >
              <span className="text-muted-foreground">Schaltet frei:</span>
              {next ? `Phase ${next.number} · ${next.title}` : "Abschluss & Research"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {modsShown.length > 0 && (
            <div className="mt-3">
              <div className="eyebrow mb-2 flex items-center gap-1.5 text-muted-foreground">
                <Layers className="h-3 w-3" /> Enthaltene Module
              </div>
              <div className="flex flex-wrap gap-1.5">
                {modsShown.map((m, i) => (
                  <span key={i} className="rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-[11px] text-foreground">{m}</span>
                ))}
                {modsMore > 0 && (
                  <span className="rounded-full border border-dashed border-[hsl(var(--glass-border))] px-2.5 py-1 text-[11px] text-muted-foreground">+{modsMore} weitere</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="relative mt-6 flex items-center justify-between">
          <button disabled={phase.number <= 1} onClick={onPrev}
            className="inline-flex items-center gap-1 rounded-xl border border-[hsl(var(--glass-border))] px-3.5 py-2 text-sm font-medium text-muted-foreground transition enabled:hover:bg-[hsl(0_0%_100%/0.04)] enabled:hover:text-foreground disabled:opacity-40">
            <ChevronLeft className="h-4 w-4" /> Vorherige
          </button>
          <span className="nums eyebrow text-muted-foreground">Phase {phase.number} / {total}</span>
          <button disabled={phase.number >= total} onClick={onNext}
            className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-b from-primary-glow to-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-glow-sm transition-all enabled:hover:gap-2 enabled:hover:shadow-glow disabled:opacity-40">
            Nächste <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
