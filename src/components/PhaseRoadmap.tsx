"use client";

import { useState, useEffect, useRef, Fragment } from "react";
import { motion } from "framer-motion";
import { Check, Info, Flag, Map, ListOrdered, Sparkles, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { phases, finaleSection, leitfadenIntro, type LeitfadenPhase } from "@/data/phases";
import { usePhaseProgress } from "@/lib/phase-progress";
import { GREEN, PhaseIcon, Collapsible } from "@/components/phase-ui";
import PhaseDetailCard from "@/components/PhaseDetailCard";
import MetroMap from "@/components/MetroMap";
import IntroHowTo from "@/components/IntroHowTo";
import FinaleSection from "@/components/FinaleSection";
// import BuddyMatchCard from "@/components/BuddyMatch"; // TODO: Buddy-Gruppe kommt später wieder rein
import { OfmAccessCard, MastermindSection } from "@/components/ExtraSections";
import type { Tier } from "@/types";

interface PhaseRoadmapProps {
  onSelectNode?: (id: string) => void;
}

type ViewMode = "phasen" | "metro";

/** Segmented-Umschalter zwischen den beiden Ansichten. */
function ViewToggle({ view, onChange }: { view: ViewMode; onChange: (v: ViewMode) => void }) {
  const options: { value: ViewMode; label: string; icon: typeof Map }[] = [
    { value: "metro", label: "Metro-Karte", icon: Map },
    { value: "phasen", label: "Phasen", icon: ListOrdered },
  ];
  return (
    <div role="radiogroup" aria-label="Ansicht umschalten" className="glass inline-flex items-center gap-0.5 rounded-xl p-1">
      {options.map((opt) => {
        const active = view === opt.value;
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span layoutId="abw-view-pill" className="absolute inset-0 -z-0 rounded-lg bg-gradient-to-b from-primary-glow to-primary shadow-glow-sm" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <Icon className="h-4 w-4" /> {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Schlanker Zugang-Umschalter: Orderflow Mastery ↔ Mastermind. */
function TierSwitch({ tier, onChange }: { tier: Tier; onChange: (t: Tier) => void }) {
  const options: { value: Tier; label: string; short: string; icon: typeof Layers }[] = [
    { value: "beide", label: "Orderflow Mastery", short: "Orderflow", icon: Layers },
    { value: "mastermind", label: "Mastermind", short: "Mastermind", icon: Sparkles },
  ];
  return (
    <div role="radiogroup" aria-label="Zugang umschalten" className="glass inline-flex items-center gap-0.5 rounded-xl p-1">
      <span className="eyebrow px-1.5 text-muted-foreground">Zugang</span>
      {options.map((opt) => {
        const active = tier === opt.value;
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span layoutId="abw-tier-pill" className="absolute inset-0 -z-0 rounded-lg bg-gradient-to-b from-primary-glow to-primary shadow-glow-sm" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative z-10 inline-flex items-center gap-1">
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{opt.label}</span>
              <span className="sm:hidden">{opt.short}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Kompakter horizontaler Stepper (Ansicht „Phasen"). */
function PhaseStepper({ selectedNum, currentNum, onSelect }: { selectedNum: number; currentNum: number; onSelect: (n: number) => void }) {
  const prog = usePhaseProgress();
  const phase = phases.find((p) => p.number === selectedNum) ?? phases[0];
  return (
    <div>
      <div className="flex items-center px-1">
        {phases.map((p, i) => {
          const done = prog.phaseDone(p);
          const sel = p.number === selectedNum;
          const cur = p.number === currentNum;
          return (
            <Fragment key={p.id}>
              <button onClick={() => onSelect(p.number)} title={`Phase ${p.number}: ${p.title}`} aria-label={`Phase ${p.number}: ${p.title}`} className="shrink-0">
                <span
                  className={cn("relative flex h-8 w-8 items-center justify-center rounded-full border-2 transition sm:h-11 sm:w-11", sel && "scale-110")}
                  style={{
                    borderColor: done ? GREEN : cur ? "hsl(var(--primary))" : "hsl(var(--border))",
                    background: done ? GREEN : sel ? "hsl(var(--primary))" : "hsl(var(--card))",
                    color: done || sel ? "#fff" : cur ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
                    boxShadow: sel
                      ? "0 0 0 4px hsl(var(--primary)/0.18), 0 8px 22px -8px hsl(var(--primary)/0.65)"
                      : cur
                        ? "0 6px 18px -10px hsl(var(--primary)/0.6)"
                        : undefined,
                  }}
                >
                  {done ? <Check className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3} /> : <span className="nums text-xs font-extrabold sm:text-sm">{p.number}</span>}
                </span>
              </button>
              {i < phases.length - 1 && (
                <div className="mx-0.5 h-0.5 flex-1 rounded sm:mx-1.5" style={{ background: done ? GREEN : "hsl(var(--border))" }} />
              )}
            </Fragment>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 text-center">
        <PhaseIcon n={selectedNum} className="h-4 w-4 text-primary" />
        <span className="font-display text-sm font-bold text-foreground">Phase {selectedNum}: {phase.title}</span>
      </div>
    </div>
  );
}

export default function PhaseRoadmap({ onSelectNode }: PhaseRoadmapProps) {
  const handleOpenModule = (nodeId: string) => onSelectNode?.(nodeId);
  const prog = usePhaseProgress();
  const currentNum = prog.currentPhaseNumber(phases);
  const [selectedNum, setSelectedNum] = useState(currentNum);
  useEffect(() => { setSelectedNum(currentNum); }, [currentNum]);

  // Beim Laden ist IMMER die Metro-Karte aktiv (kein Wiederherstellen aus
  // localStorage) – Umschalten auf „Phasen" bleibt während der Sitzung möglich.
  const [view, setView] = useState<ViewMode>("metro");
  const changeView = (v: ViewMode) => setView(v);

  // Zugang/Tier: Standard ist IMMER Orderflow Mastery („beide"); Mastermind
  // lässt sich auswählen, wird aber nicht als Default gespeichert.
  const [tier, setTier] = useState<Tier>("beide");
  const changeTier = (t: Tier) => setTier(t);

  const phase: LeitfadenPhase = phases.find((p) => p.number === selectedNum) ?? phases[0];
  const goPrev = () => setSelectedNum((n) => Math.max(1, n - 1));
  const goNext = () => setSelectedNum((n) => Math.min(phases.length, n + 1));

  // In der Metro-Ansicht steht die Detailkarte oben — beim Antippen einer
  // weiter unten liegenden Station dorthin scrollen, damit man sie sieht.
  const detailRef = useRef<HTMLDivElement>(null);
  const selectFromMetro = (n: number) => {
    setSelectedNum(n);
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Sprung-Befehle aus dem Roadmap-Lotsen (Chat) annehmen.
  useEffect(() => {
    function onGoto(e: Event) {
      const n = (e as CustomEvent<{ phase?: number }>).detail?.phase;
      if (typeof n === "number" && n >= 1 && n <= phases.length) {
        setSelectedNum(n);
        requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    }
    window.addEventListener("abw:gotoPhase", onGoto);
    return () => window.removeEventListener("abw:gotoPhase", onGoto);
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Hero */}
      <div className="relative mb-8 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--glass-border))] bg-[hsl(0_0%_100%/0.03)] px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
          <span className="eyebrow text-primary">Deine Ausbildungs-Roadmap</span>
        </div>
        <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-[2.6rem]">
          Leitfaden — in <span className="text-gradient-primary">{phases.length} Phasen</span> zum Trader
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          Eine Phase nach der anderen. Tippe eine Station an, um Theorie &amp; Praxis zu sehen.
        </p>
      </div>

      {/* Ansicht- + Zugang-Umschalter */}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
        <ViewToggle view={view} onChange={changeView} />
        <TierSwitch tier={tier} onChange={changeTier} />
      </div>

      {/* Intro (einklappbar) */}
      <div className="mb-5">
        <Collapsible title="So funktioniert der Leitfaden" icon={<Info className="h-4 w-4" />}>
          <IntroHowTo intro={leitfadenIntro} />
        </Collapsible>
      </div>

      {view === "phasen" ? (
        <>
          <div className="mb-5">
            <PhaseStepper selectedNum={selectedNum} currentNum={currentNum} onSelect={setSelectedNum} />
          </div>
          <div ref={detailRef} className="scroll-mt-20">
            <PhaseDetailCard phase={phase} total={phases.length} onPrev={goPrev} onNext={goNext} onJumpToPhase={setSelectedNum} onOpenModule={handleOpenModule} />
          </div>
        </>
      ) : (
        <>
          {/* Metro-Karte oben — Antippen einer Station zeigt die Phase unten */}
          <div className="eyebrow mb-4 text-center text-muted-foreground">Dein Weg — alle {phases.length} Phasen</div>
          <MetroMap selectedNum={selectedNum} onSelect={selectFromMetro} />
          <div ref={detailRef} className="mt-8 scroll-mt-20">
            <PhaseDetailCard phase={phase} total={phases.length} onPrev={goPrev} onNext={goNext} onJumpToPhase={selectFromMetro} onOpenModule={handleOpenModule} />
          </div>
        </>
      )}

      {/* Optionaler OFM-Zugang (WhatsApp). Mastermind nur bei aktivem Mastermind-Zugang. */}
      <div className="mt-8 space-y-4">
        <OfmAccessCard />
        {/* TODO: Buddy-Gruppe kommt später wieder rein: <BuddyMatchCard /> */}
        {tier === "mastermind" && <MastermindSection tier={tier} />}
      </div>

      {/* Abschluss / Research – erst beim letzten Schritt (Phase 10) einblenden */}
      {selectedNum === phases.length && (
        <div className="mt-6">
          <Collapsible title={`Nach den ${phases.length} Phasen: Research & Abschluss`} icon={<Flag className="h-4 w-4" />} defaultOpen>
            <FinaleSection data={finaleSection} />
          </Collapsible>
        </div>
      )}
    </div>
  );
}
