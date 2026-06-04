"use client";

// Detailkarte einer gewählten Phase: Outcome, Theorie, Praxis, To-Dos,
// Tutorial-Timing, Mini-Knowledge-Graph und Vor/Zurück.
// Wird sowohl von der Stepper- als auch von der Metro-Ansicht genutzt.

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, ChevronLeft, Film, Target, Trophy, Compass, Clock,
  Network, ArrowRight, ArrowLeft, Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { phases, type LeitfadenPhase } from "@/data/phases";
import { phaseExtras } from "@/data/phase-extras";
import { usePhaseProgress } from "@/lib/phase-progress";
import { PhaseIcon, ProgressRing } from "@/components/phase-ui";
import TheoryList from "@/components/TheoryList";
import TodoChecklist from "@/components/TodoChecklist";

interface PhaseDetailCardProps {
  phase: LeitfadenPhase;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onJumpToPhase?: (n: number) => void;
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

export default function PhaseDetailCard({ phase, total, onPrev, onNext, onJumpToPhase }: PhaseDetailCardProps) {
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
      <motion.div key={phase.number} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
        className="rounded-2xl border-2 bg-card p-5 sm:p-6" style={{ borderColor: "hsl(var(--primary)/0.5)" }}>
        {/* Kopf */}
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-primary" style={{ background: "hsl(var(--primary)/0.12)" }}>
            <PhaseIcon n={phase.number} className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-primary">Phase {phase.number} / {total}</div>
            <h3 className="text-xl font-extrabold leading-tight text-foreground">{phase.title}</h3>
            {phase.goal && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{phase.goal}</p>}
          </div>
          <ProgressRing pct={prog.phaseDonePct(phase)} />
        </div>

        {/* Outcome – Was du danach kannst */}
        {extra?.outcome && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-success/30 bg-success/5 p-3.5">
            <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-success">Was du danach kannst</div>
              <p className="mt-0.5 text-sm leading-relaxed text-foreground">{extra.outcome}</p>
            </div>
          </div>
        )}

        {/* Zwei Spalten */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {/* Theorie */}
          <div className="rounded-xl border border-border bg-background-secondary/50 p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-border pb-2.5 text-sm font-bold text-foreground">
              <Film className="h-4 w-4 text-primary" /> Das schaust du <span className="font-normal text-muted-foreground">· Theorie</span>
            </div>
            {phase.theory.length ? <TheoryList groups={phase.theory} /> : <p className="text-sm text-muted-foreground">In dieser Phase keine neuen Videos — Fokus liegt auf der Praxis.</p>}
            {extra?.timingNote && (
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-border bg-card p-2.5">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-primary">Reihenfolge & wann</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{extra.timingNote}</p>
                </div>
              </div>
            )}
          </div>

          {/* Praxis */}
          <div className="rounded-xl border border-border bg-background-secondary/50 p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-border pb-2.5 text-sm font-bold text-foreground">
              <Target className="h-4 w-4 text-primary" /> Das machst du <span className="font-normal text-muted-foreground">· Praxis</span>
            </div>
            {extra?.howToStart && (
              <div className="mb-3 flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-2.5">
                <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-primary">So fängst du an</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-foreground">{extra.howToStart}</p>
                </div>
              </div>
            )}
            {phase.practiceIntro && (
              <>
                <p className={cn("text-sm leading-relaxed text-muted-foreground", !descOpen && "line-clamp-3")}>{phase.practiceIntro}</p>
                {phase.practiceIntro.length > 180 && (
                  <button onClick={() => setDescOpen((o) => !o)} className="mt-1 text-xs font-semibold text-primary">{descOpen ? "weniger anzeigen" : "mehr anzeigen"}</button>
                )}
              </>
            )}
            {phase.practiceLists?.map((l, li) => (
              <div key={li} className="mt-3">
                <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{l.heading}</div>
                <div className="flex flex-wrap gap-1.5">
                  {l.items.map((it, ii) => (
                    <span key={ii} className="rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] text-foreground">{it}</span>
                  ))}
                </div>
              </div>
            ))}
            {phase.todos.length > 0 && <div className="mt-4 border-t border-border pt-3"><TodoChecklist phaseId={phase.id} todos={phase.todos} /></div>}
          </div>
        </div>

        {/* Mini-Knowledge-Graph: baut auf / schaltet frei / enthaltene Module */}
        <div className="mt-4 rounded-xl border border-border bg-background-secondary/40 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
            <Network className="h-4 w-4 text-primary" /> Einordnung <span className="font-normal text-muted-foreground">· was gehört dazu?</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              disabled={!prev}
              onClick={() => prev && onJumpToPhase?.(prev.number)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground transition enabled:hover:border-primary enabled:hover:text-primary disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="text-muted-foreground">Baut auf:</span>
              {prev ? `Phase ${prev.number} · ${prev.title}` : "Start der Ausbildung"}
            </button>
            <button
              disabled={!next}
              onClick={() => next && onJumpToPhase?.(next.number)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground transition enabled:hover:border-primary enabled:hover:text-primary disabled:opacity-40"
            >
              <span className="text-muted-foreground">Schaltet frei:</span>
              {next ? `Phase ${next.number} · ${next.title}` : "Abschluss & Research"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {modsShown.length > 0 && (
            <div className="mt-3">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                <Layers className="h-3 w-3" /> Enthaltene Module
              </div>
              <div className="flex flex-wrap gap-1.5">
                {modsShown.map((m, i) => (
                  <span key={i} className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-foreground">{m}</span>
                ))}
                {modsMore > 0 && (
                  <span className="rounded-full border border-dashed border-border px-2.5 py-1 text-[11px] text-muted-foreground">+{modsMore} weitere</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-5 flex items-center justify-between">
          <button disabled={phase.number <= 1} onClick={onPrev}
            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-muted-foreground transition enabled:hover:bg-card-elevated enabled:hover:text-foreground disabled:opacity-40">
            <ChevronLeft className="h-4 w-4" /> Vorherige
          </button>
          <span className="text-xs font-semibold text-muted-foreground">Phase {phase.number} / {total}</span>
          <button disabled={phase.number >= total} onClick={onNext}
            className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-bold text-primary-foreground transition enabled:hover:gap-2 disabled:opacity-40">
            Nächste <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
