"use client";

// Detailkarte einer Phase – Aufbau nach dem offiziellen Leitfaden-PDF:
// oben "Was du lernen wirst" + "Was du danach kannst", darunter zwei Spalten
// (links Theorie/Videos, rechts Praxis), darunter "Zusätzliche Videos".
// Module sind klickbar (führen zum Video bzw. zur Modul-Ansicht). Der Abschluss
// wird automatisch aus den bestandenen Abschlussprüfungen (`passed`) ermittelt –
// der "Nächste"-Button ist gesperrt, bis alle Module der Phase bestanden sind.
// Nur die eigenen Praxis-Aufgaben (Phase 3 & 4) darf der Nutzer selbst abhaken.

import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, ChevronLeft, Film, Trophy, Lightbulb, Sparkles, Info,
  Target, PlayCircle, Lock, CheckCircle2, Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  phases, phaseLabel, mainPhaseCount, categories, type LeitfadenPhase,
} from "@/data/phases";
import { phaseExtras } from "@/data/phase-extras";
import { extraVideoUrl } from "@/data/video-links";
import { isPhaseComplete, usePhaseProgress, todoKey } from "@/lib/phase-progress";
import { findNodeIdForModule } from "@/lib/module-links";
import { PhaseIcon, categoryColor } from "@/components/phase-ui";
import TheoryList from "@/components/TheoryList";
import type { Tier } from "@/types";

interface PhaseDetailCardProps {
  phase: LeitfadenPhase;
  index: number;
  total: number;
  /** Index der aktuellen (ersten offenen) Phase – Phasen danach sind gesperrt. */
  currentIndex?: number;
  onPrev: () => void;
  onNext: () => void;
  /** Aktueller Zugang – steuert die Anzeige der Mastermind-Zusatzvideos. */
  tier?: Tier;
  /** Bestandene Curriculum-Node-IDs (reale Abschlussprüfungen der Plattform). */
  passed?: Set<string>;
  /** Klick auf ein Modul → öffnet die Modul-Ansicht (oder das echte Video). */
  onOpenModule?: (nodeId: string) => void;
}

const EMPTY: Set<string> = new Set();

/**
 * "Zusätzliche Videos" – wie die Theorie-Module direkt anklickbar: öffnet das echte
 * Video (sobald eine URL in video-links.ts hinterlegt ist), sonst die In-App-Modul-
 * Ansicht. Bestandene (aus den realen Abschlussprüfungen) bekommen ein grünes Häkchen.
 */
function ExtraVideoList({
  items,
  onOpenModule,
  passed,
  locked,
}: {
  items: string[];
  onOpenModule?: (nodeId: string) => void;
  passed?: Set<string>;
  locked?: boolean;
}) {
  return (
    <ul className="space-y-1.5">
      {items.map((title, i) => {
        const url = extraVideoUrl(title);
        const nodeId = findNodeIdForModule(title);
        const done = Boolean(nodeId && passed?.has(nodeId));
        const canOpen = Boolean(url) || Boolean(nodeId && onOpenModule);
        const base = "flex w-full items-start gap-2 text-left text-[13px] leading-relaxed text-foreground/90";
        if (locked) {
          return (
            <li key={i} className="flex items-start gap-2 text-[13px] leading-relaxed text-muted-foreground/70">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden /><span>{title}</span>
            </li>
          );
        }
        const icon = done ? (
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden />
        ) : (
          <PlayCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/80" aria-hidden />
        );
        if (url) {
          return (
            <li key={i}>
              <a href={url} target="_blank" rel="noopener noreferrer" className={cn(base, "transition hover:text-primary")}>{icon}<span>{title}</span></a>
            </li>
          );
        }
        if (nodeId && onOpenModule) {
          return (
            <li key={i}>
              <button type="button" onClick={() => onOpenModule(nodeId)} aria-label={`Modul öffnen: ${title}`} className={cn(base, "transition hover:text-primary")}>{icon}<span>{title}</span></button>
            </li>
          );
        }
        return (
          <li key={i} className={base}>{icon}<span>{title}</span></li>
        );
      })}
    </ul>
  );
}

export default function PhaseDetailCard({ phase, index, total, currentIndex, onPrev, onNext, tier, passed, onOpenModule }: PhaseDetailCardProps) {
  const { toggleTodo, isTodoDone } = usePhaseProgress();
  const extra = phaseExtras[phase.id];
  const cat = categories.find((c) => c.id === phase.category);
  const catColor = categoryColor(phase.category);

  const complete = isPhaseComplete(phase, passed ?? EMPTY);
  const isLast = index >= total - 1;

  // Gesperrt = Phase liegt NACH der aktuellen (erste offene) Phase. Erst die
  // vorherige(n) Phase(n) abschließen, dann wird diese freigeschaltet.
  const locked = typeof currentIndex === "number" && index > currentIndex;
  const currentPhase = typeof currentIndex === "number" ? phases[currentIndex] : null;

  // Aufgaben-Block nur, wenn die Phase wirklich Aufgaben hat (Phase 3 & 4).
  const hasPractice = Boolean(
    phase.practiceIntro ||
    (phase.practiceLists && phase.practiceLists.length > 0) ||
    (phase.resources && phase.resources.length > 0) ||
    phase.todos.length > 0,
  );

  const forAll = extra?.extraVideos?.forAll ?? [];
  const mastermindVideos = extra?.extraVideos?.mastermind ?? [];
  // Mastermind-Videos sind IMMER als Vorschau sichtbar; für Nicht-Member gesperrt
  // (Teaser: Titel + Schloss), für Mastermind-Member klickbar wie normale Videos.
  const isMastermind = tier === "mastermind" || tier === "excellence";
  const mastermindLocked = locked || !isMastermind;

  return (
    <AnimatePresence mode="wait">
      <motion.div key={phase.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong relative overflow-hidden rounded-2xl p-5 sm:p-7">

        {/* Kopf */}
        <div className="relative flex items-start gap-4">
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border"
            style={{
              color: `hsl(${catColor})`,
              borderColor: `hsl(${catColor} / 0.25)`,
              background: `linear-gradient(to bottom right, hsl(${catColor} / 0.2), hsl(${catColor} / 0.05))`,
            }}
          >
            <PhaseIcon n={phase.number} className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow text-primary">Phase {phaseLabel(phase)} / {mainPhaseCount}</span>
              {cat && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    color: `hsl(${catColor})`,
                    borderColor: `hsl(${catColor} / 0.35)`,
                    backgroundColor: `hsl(${catColor} / 0.1)`,
                  }}
                >
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: `hsl(${catColor})` }} />
                  {cat.label}
                </span>
              )}
              {locked && (
                <span className="inline-flex items-center gap-1 rounded-md border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.05)] px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                  <Lock className="h-3 w-3" /> Gesperrt
                </span>
              )}
            </div>
            <h3 className="mt-1.5 font-display text-xl font-extrabold leading-tight tracking-tight text-foreground sm:text-2xl">{phase.title}</h3>
            {phase.goal && <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{phase.goal}</p>}
          </div>
        </div>

        {/* Sperr-Hinweis */}
        {locked && (
          <div className="relative mt-5 flex items-start gap-3 rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.04)] p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Lock className="h-4 w-4" /></span>
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-foreground/90">Diese Phase ist noch gesperrt</div>
              <p className="mt-1 text-[12px] leading-relaxed text-foreground/60">
                Schließe zuerst die vorherigen Phasen ab, um sie freizuschalten.
                {currentPhase && <> Aktuell dran: <span className="font-semibold text-primary">Phase {phaseLabel(currentPhase)} · {currentPhase.title}</span>.</>}
                {" "}Unten siehst du schon eine Vorschau, was dich erwartet.
              </p>
            </div>
          </div>
        )}

        {/* Was du lernen wirst */}
        {extra?.learn && (
          <div className="relative mt-5 flex items-start gap-3 rounded-2xl border border-primary/25 bg-primary/5 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Lightbulb className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-primary">Was du lernen wirst</div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-foreground/60">{extra.learn}</p>
            </div>
          </div>
        )}

        {/* Was du danach kannst */}
        {extra?.outcome && (
          <div className="relative mt-4 flex items-start gap-3 rounded-2xl border border-success/25 bg-success/5 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
              <Trophy className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-success">Was du danach kannst</div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-foreground/60">{extra.outcome}</p>
            </div>
          </div>
        )}

        {/* Zwei Spalten: Theorie | Praxis */}
        <div className="relative mt-4 grid gap-4 lg:grid-cols-2">
          {/* Theorie / Videos */}
          <div className="rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-[hsl(var(--hairline))] pb-3 text-sm font-bold text-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary"><Film className="h-3.5 w-3.5" /></span>
              Das schaust du <span className="font-normal text-muted-foreground">· Theorie</span>
            </div>
            {phase.theory.length ? (
              <TheoryList groups={phase.theory} passed={passed} onOpenModule={onOpenModule} locked={locked} />
            ) : (
              <p className="text-sm text-muted-foreground">In dieser Phase keine neuen Videos.</p>
            )}
            {locked && phase.theory.length > 0 && (
              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground/80">
                <Lock className="h-3 w-3" /> Videos werden freigeschaltet, sobald die vorherige Phase abgeschlossen ist.
              </p>
            )}
          </div>

          {/* Praxis */}
          <div className={cn("rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4", locked && "pointer-events-none select-none opacity-60")}>
            <div className="mb-3 flex items-center gap-2 border-b border-[hsl(var(--hairline))] pb-3 text-sm font-bold text-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary"><Target className="h-3.5 w-3.5" /></span>
              Das machst du <span className="font-normal text-muted-foreground">· Praxis</span>
            </div>

            {hasPractice ? (
              <>
                {phase.practiceIntro && (
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{phase.practiceIntro}</p>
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
                {phase.todos.length > 0 && (
                  <div className="mt-3">
                    <div className="eyebrow mb-2 text-muted-foreground">Zum Abhaken</div>
                    <ul className="space-y-1.5">
                      {phase.todos.map((t, ti) => {
                        const key = todoKey(phase.id, ti);
                        const checked = isTodoDone(key);
                        return (
                          <li key={ti}>
                            <button
                              type="button"
                              onClick={() => toggleTodo(key)}
                              aria-pressed={checked}
                              className="flex w-full items-start gap-2 text-left text-[13px] leading-relaxed"
                            >
                              <span className={cn(
                                "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition",
                                checked ? "border-success bg-success/20 text-success" : "border-[hsl(var(--hairline))] text-transparent hover:border-primary/60"
                              )}>
                                <Check className="h-2.5 w-2.5" aria-hidden />
                              </span>
                              <span className={cn(checked ? "font-medium text-success" : "text-foreground/90")}>{t}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
                {phase.resources && phase.resources.length > 0 && (
                  <div className="mt-4">
                    <div className="eyebrow mb-2 text-muted-foreground">Hilfsmittel & Tools</div>
                    <div className="flex flex-wrap gap-1.5">
                      {phase.resources.map((r, ri) =>
                        r.url.startsWith("#") ? (
                          <span key={ri} className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] px-2.5 py-1 text-[11px] text-muted-foreground">
                            {r.label} · Link folgt
                          </span>
                        ) : (
                          <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-[11px] text-foreground transition hover:border-primary/50 hover:text-primary">
                            {r.label}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                In dieser Phase gibt es keine zusätzlichen Übungsaufgaben – schau die Videos und schließe die Abschlussprüfungen der Module ab.
              </p>
            )}
          </div>
        </div>

        {/* Zusätzliche Videos */}
        {forAll.length > 0 && (
          <div className="relative mt-4 rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary"><PlayCircle className="h-3.5 w-3.5" /></span>
              Zusätzliche Videos
            </div>
            <ExtraVideoList items={forAll} onOpenModule={onOpenModule} passed={passed} locked={locked} />
          </div>
        )}
        {mastermindVideos.length > 0 && (
          <div className="relative mt-4 rounded-2xl border border-[hsl(330_80%_60%/0.3)] bg-[hsl(330_80%_60%/0.06)] p-4">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-bold text-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[hsl(330_80%_60%/0.15)] text-[hsl(330_80%_62%)]"><Sparkles className="h-3.5 w-3.5" /></span>
              Zusätzliche Videos <span className="font-normal text-muted-foreground">· Mastermind</span>
              {!isMastermind && (
                <span className="eyebrow ml-auto inline-flex max-w-full items-start gap-1 rounded-full border px-2.5 py-1" style={{ borderColor: "hsl(330 80% 62% / 0.5)", color: "hsl(330 80% 62%)", background: "hsl(330 80% 60% / 0.06)" }}>
                  <Lock className="mt-px h-3 w-3 shrink-0" /> mit Mastermind freischalten
                </span>
              )}
            </div>
            <ExtraVideoList items={mastermindVideos} onOpenModule={onOpenModule} passed={passed} locked={mastermindLocked} />
          </div>
        )}

        {/* Sonstiges */}
        {extra?.misc && (
          <div className="relative mt-4 flex items-start gap-2 rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <div className="eyebrow text-primary">Sonstiges</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{extra.misc}</p>
            </div>
          </div>
        )}

        {/* Gate-Hinweis */}
        {!isLast && (
          <div className={cn(
            "relative mt-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs",
            complete ? "border-success/30 bg-success/5 text-success" : "border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] text-muted-foreground"
          )}>
            {complete ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <Lock className="h-4 w-4 shrink-0" />}
            {complete
              ? "Alle Abschlussprüfungen dieser Phase bestanden – die nächste Phase ist freigeschaltet."
              : "Die nächste Phase wird automatisch freigeschaltet, sobald du alle Abschlussprüfungen dieser Phase bestanden hast."}
          </div>
        )}

        {/* Navigation — auf dem Handy steht das Label zentriert ÜBER den Buttons
            (sonst kein Platz, es überlappte den Nächste-Button). Ab sm sitzt es per
            3-Spalten-Grid [1fr auto 1fr] exakt mittig zwischen beiden Buttons. */}
        <div className="relative mt-4">
          <span className="nums eyebrow mb-3 block text-center text-muted-foreground sm:hidden">Phase {phaseLabel(phase)} / {mainPhaseCount}</span>
          <div className="flex items-center justify-between gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr]">
            <button disabled={index <= 0} onClick={onPrev}
              className="inline-flex items-center gap-1 rounded-xl border border-[hsl(var(--glass-border))] px-3.5 py-2 text-sm font-medium text-muted-foreground transition enabled:hover:bg-[hsl(0_0%_100%/0.04)] enabled:hover:text-foreground disabled:opacity-40 sm:justify-self-start">
              <ChevronLeft className="h-4 w-4" /> Vorherige
            </button>
            <span className="nums eyebrow hidden text-center text-muted-foreground sm:block">Phase {phaseLabel(phase)} / {mainPhaseCount}</span>
            <button disabled={isLast || !complete} onClick={onNext}
              title={!complete && !isLast ? "Erst alle Abschlussprüfungen dieser Phase bestehen" : undefined}
              className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-b from-primary-glow to-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-glow-sm transition-all enabled:hover:gap-2 enabled:hover:shadow-glow disabled:opacity-40 sm:justify-self-end">
              {!complete && !isLast && <Lock className="h-3.5 w-3.5" />}
              Nächste <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
