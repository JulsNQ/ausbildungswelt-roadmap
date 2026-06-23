"use client";

// Ausbildungs-Seite im echten ausbildungswelt.traivend.com-Look:
// Seiten-Header → Übersicht-Stats → Erfolge → Suche → Skill-Tree-Roadmap →
// Phasen-Detailkarte. Auswahl in der Roadmap (Index in `phases`) zeigt die
// Phase in der Detailkarte darunter.

import { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Trophy, Medal, Award, Star, TrendingUp } from "lucide-react";
import { phases, type LeitfadenPhase } from "@/data/phases";
import {
  currentPhaseIndex,
  overallPct,
  phaseExamStats,
} from "@/lib/phase-progress";

/** Fortschritts-Ring wie in der echten App: dünner SVG-Donut, Orange→Jasper-Arc, % innen. */
function StatRing({ pct }: { pct: number }) {
  const r = 24, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: 58, height: 58 }}>
      <svg width="58" height="58" viewBox="0 0 56 56" className="-rotate-90">
        <defs>
          <linearGradient id="tv-ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6a823" />
            <stop offset="100%" stopColor="#de5842" />
          </linearGradient>
        </defs>
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--tv-track)" strokeWidth="6" />
        <motion.circle
          cx="28" cy="28" r={r} fill="none" stroke="url(#tv-ring-grad)" strokeWidth="6" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct / 100) }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[12px] font-bold" style={{ color: "var(--tv-orange)" }}>{pct}%</span>
    </div>
  );
}
import PhaseDetailCard from "@/components/PhaseDetailCard";
import MetroMap from "@/components/MetroMap";
import { MastermindSection } from "@/components/ExtraSections";
import type { Tier } from "@/types";

interface PhaseRoadmapProps {
  onSelectNode?: (id: string) => void;
  completedNodeIds?: string[];
  tier?: Tier;
}

export default function PhaseRoadmap({ onSelectNode, completedNodeIds, tier = "beide" }: PhaseRoadmapProps) {
  const handleOpenModule = (nodeId: string) => onSelectNode?.(nodeId);
  const passed = useMemo(() => new Set(completedNodeIds ?? []), [completedNodeIds]);
  const currentIndex = currentPhaseIndex(phases, passed);
  const [selectedIndex, setSelectedIndex] = useState(currentIndex);
  useEffect(() => { setSelectedIndex(currentIndex); }, [currentIndex]);

  const phase: LeitfadenPhase = phases[selectedIndex] ?? phases[0];
  const goPrev = () => setSelectedIndex((i) => Math.max(0, i - 1));
  const goNext = () => setSelectedIndex((i) => Math.min(phases.length - 1, i + 1));

  const overall = overallPct(phases, passed);
  const moduleStats = useMemo(() => {
    let done = 0, total = 0;
    for (const p of phases) { const s = phaseExamStats(p, passed); done += s.passed; total += s.total; }
    return { done, total };
  }, [passed]);

  const detailRef = useRef<HTMLDivElement>(null);
  const selectFromTree = (i: number) => {
    setSelectedIndex(i);
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Sprung aus dem Roadmap-Lotsen (Chat): Phasen per Nummer.
  useEffect(() => {
    function onGoto(e: Event) {
      const n = (e as CustomEvent<{ phase?: number }>).detail?.phase;
      if (typeof n !== "number") return;
      const idx = phases.findIndex((p) => p.number === n);
      if (idx >= 0) {
        setSelectedIndex(idx);
        requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    }
    window.addEventListener("abw:gotoPhase", onGoto);
    return () => window.removeEventListener("abw:gotoPhase", onGoto);
  }, []);

  return (
    <div className="wrap">
      {/* Seiten-Header */}
      <div className="page-head">
        <div>
          <h1>Ausbildung</h1>
          <p className="subtitle">Dein Weg zum professionellen Trader</p>
          <p className="script-line">Schön, dass du dranbleibst</p>
        </div>
      </div>

      {/* Übersicht */}
      <div className="section-label">Übersicht</div>
      <div className="stats">
        <div className="raised stat between">
          <div className="meta-col">
            <span className="label">Gesamtfortschritt</span>
            <span className="big">{overall}%</span>
            <span className="hint"><TrendingUp className="h-3 w-3" /> Auf dem richtigen Weg</span>
          </div>
          <StatRing pct={overall} />
        </div>
        <div className="raised stat">
          <div className="stat-ico"><Star className="h-5 w-5" /></div>
          <div className="meta-col"><span className="big">78</span><span className="label">Sterne gesammelt</span></div>
        </div>
        <div className="raised stat">
          <div className="stat-ico green"><Trophy className="h-5 w-5" /></div>
          <div className="meta-col"><span className="big">{moduleStats.done} / {moduleStats.total}</span><span className="label">Module abgeschlossen</span></div>
        </div>
        <div className="raised stat">
          <div className="stat-ico"><Award className="h-5 w-5" /></div>
          <div className="meta-col"><span className="big">9.8h</span><span className="label">Lernzeit</span></div>
        </div>
      </div>

      {/* Erfolge */}
      <div className="head-row" style={{ marginTop: 24 }}>
        <div className="section-label" style={{ margin: 0 }}>Erfolge</div>
        <button className="tlink">Alle anzeigen</button>
      </div>
      <div className="ach-grid" style={{ marginTop: 12 }}>
        <div className="raised ach">
          <div className="ach-ico"><Trophy className="h-5 w-5" /></div>
          <div><div className="t">Legende</div><div className="d">Schließe 100 Module ab</div></div>
        </div>
        <div className="raised ach">
          <div className="ach-ico"><Medal className="h-5 w-5" /></div>
          <div><div className="t">Meister</div><div className="d">Schließe 50 Module ab</div></div>
        </div>
        <div className="raised ach">
          <div className="ach-ico"><Award className="h-5 w-5" /></div>
          <div><div className="t">Experte</div><div className="d">Schließe 25 Module ab</div></div>
        </div>
      </div>

      {/* Suche */}
      <div className="search">
        <Search className="h-4 w-4" />
        <input type="text" placeholder="Module suchen…" />
      </div>

      {/* Roadmap — kompakte Metro */}
      <div className="head-row" style={{ marginTop: 26 }}>
        <div className="section-label" style={{ margin: 0 }}>Deine Roadmap <span style={{ color: "var(--tv-xmuted)", fontWeight: 500 }}>· 12 Phasen</span></div>
      </div>
      <div className="raised" style={{ padding: "18px 14px", marginTop: 12 }}>
        <MetroMap selectedIndex={selectedIndex} onSelect={selectFromTree} completedNodeIds={completedNodeIds} />
      </div>

      {/* Detailkarte */}
      <div ref={detailRef} className="mt-2 scroll-mt-20 pb-4">
        <PhaseDetailCard
          phase={phase}
          index={selectedIndex}
          total={phases.length}
          currentIndex={currentIndex}
          onPrev={goPrev}
          onNext={goNext}
          tier={tier}
          passed={passed}
          onOpenModule={handleOpenModule}
        />
      </div>

      {/* Mastermind */}
      <div className="mt-8 space-y-4 pb-10">
        {/* Immer sichtbar: Nicht-Member sehen gesperrten Teaser, Member volles Programm. */}
        <MastermindSection tier={tier} />
      </div>
    </div>
  );
}
