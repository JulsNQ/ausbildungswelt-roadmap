"use client";

// Skill-Tree-Roadmap im echten ausbildungswelt.traivend.com-/ausbildung-Look:
// 4 kategorie-getönte Sektions-Bänder (Einstieg/Vorbereitung/Edge/Finale) mit
// Modul-Karten an einer vertikalen Verbinder-Linie, Verzweigung im Einstieg-Band
// (Onboarding → Grundlagen-Analyse + BIAS nebeneinander → Technische), und
// Unterphasen-Strängen für 7a/b/c und 10a/b. Status/Fortschritt datengetrieben
// aus den bestandenen Abschlussprüfungen (`passed`) – sequentielles Gating.

import { Check, Play, Flag, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { phases, phaseLabel, categories } from "@/data/phases";
import { currentPhaseIndex, phaseExamStats } from "@/lib/phase-progress";
import { PhaseIcon } from "@/components/phase-ui";

interface SkillTreeProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
  completedNodeIds?: string[];
}

type Status = "done" | "current" | "locked";

// Demo-Lernzeit/-Lektionen je Hauptphase (Optik – echte Werte kommen später aus der Plattform).
const META: Record<number, { dur: string; lessons: number }> = {
  1: { dur: "5h 46min", lessons: 70 },
  2: { dur: "4h 12min", lessons: 58 },
  3: { dur: "6h 03min", lessons: 81 },
  4: { dur: "3h 30min", lessons: 44 },
  5: { dur: "4h 50min", lessons: 62 },
  6: { dur: "7h 18min", lessons: 95 },
  7: { dur: "8h 04min", lessons: 110 },
  8: { dur: "5h 22min", lessons: 68 },
  9: { dur: "4h 41min", lessons: 57 },
  10: { dur: "6h 15min", lessons: 79 },
  11: { dur: "5h 09min", lessons: 64 },
  12: { dur: "6h 33min", lessons: 88 },
};
const SUB_DUR: Record<string, string> = {
  "phase-7a": "2h 10min",
  "phase-7b": "3h 05min",
  "phase-7c": "2h 49min",
  "phase-10a": "2h 58min",
  "phase-10b": "3h 17min",
};
const SUB_TITLE: Record<string, string> = {
  "phase-7a": "Scalping",
  "phase-7b": "Intraday",
  "phase-7c": "Live-Markt-Analyse",
  "phase-10a": "Eigenkapital",
  "phase-10b": "Fremdkapital",
};

const idxOf = (id: string) => phases.findIndex((p) => p.id === id);

export default function SkillTree({ selectedIndex, onSelect, completedNodeIds }: SkillTreeProps) {
  const passed = new Set(completedNodeIds ?? []);
  const currentIndex = currentPhaseIndex(phases, passed);

  // Sequentielles Gating: alles vor der aktuellen Phase = erledigt, dann aktuell, danach gesperrt.
  const statusAt = (i: number): Status =>
    i < currentIndex ? "done" : i === currentIndex ? "current" : "locked";
  const pctAt = (i: number): number => {
    if (i < currentIndex) return 100;
    if (i > currentIndex) return 0;
    const { passed: d, total } = phaseExamStats(phases[i], passed);
    return total ? Math.round((d / total) * 100) : 0;
  };

  /** Eine Modul-Karte für eine Phase (per Index). */
  function ModCard({ i, title }: { i: number; title?: string }) {
    const p = phases[i];
    const st = statusAt(i);
    const pct = pctAt(i);
    const meta = META[p.number];
    const sel = i === selectedIndex;
    return (
      <button
        type="button"
        onClick={() => onSelect(i)}
        className={cn("mod", st, sel && "selected")}
        aria-current={sel ? "true" : undefined}
        aria-label={`Phase ${phaseLabel(p)}: ${title ?? p.title}`}
      >
        <div className="mod-head">
          <span className="mod-ico"><PhaseIcon n={p.number} className="h-4 w-4" /></span>
          <span className="mod-title">
            <span className="n">PHASE {phaseLabel(p)}</span>
            <span className="t">{title ?? p.title}</span>
          </span>
          <span className={cn("status", st)}>
            {st === "done" ? <Check className="h-3.5 w-3.5" strokeWidth={3} />
              : st === "current" ? <Play className="h-3 w-3" fill="currentColor" />
              : phaseLabel(p)}
          </span>
        </div>
        <div className="prog">
          <div className="bar"><i className={st === "done" ? "green" : "orange"} style={{ width: `${pct}%` }} /></div>
          <span className="pct">{pct}%</span>
        </div>
        {meta && <div className="meta">⏱ {meta.dur} <span className="sep">·</span> {meta.lessons} Lektionen</div>}
        {st === "done" && <div className="stars">★ ★ ★</div>}
        <span className="ghost">Zusammenfassung anzeigen ↗</span>
      </button>
    );
  }

  /** Parent-Karte (7/10) mit aggregiertem Status + Unterphasen-Strang. */
  function ParentCard({ subIds, title, number }: { subIds: string[]; title: string; number: number }) {
    const subIdx = subIds.map(idxOf);
    const firstSel = subIdx.includes(selectedIndex);
    const st: Status = subIdx.every((i) => statusAt(i) === "done")
      ? "done"
      : subIdx.includes(currentIndex)
        ? "current"
        : "locked";
    const meta = META[number];
    return (
      <div className="sub-wrap" style={{ alignItems: "stretch", width: 300, maxWidth: "100%" }}>
        <button
          type="button"
          onClick={() => onSelect(subIdx[0])}
          className={cn("mod", st, firstSel && "selected")}
          aria-label={`Phase ${number}: ${title}`}
        >
          <div className="mod-head">
            <span className="mod-ico"><PhaseIcon n={number} className="h-4 w-4" /></span>
            <span className="mod-title">
              <span className="n">PHASE {number}</span>
              <span className="t">{title}</span>
            </span>
            <span className={cn("status", st)}>
              {st === "done" ? <Check className="h-3.5 w-3.5" strokeWidth={3} />
                : st === "current" ? <Play className="h-3 w-3" fill="currentColor" />
                : number}
            </span>
          </div>
          <div className="prog">
            <div className="bar"><i className={st === "done" ? "green" : "orange"} style={{ width: st === "done" ? "100%" : "0%" }} /></div>
            <span className="pct">{st === "done" ? 100 : 0}%</span>
          </div>
          {meta && <div className="meta">⏱ {meta.dur} <span className="sep">·</span> {meta.lessons} Lektionen</div>}
        </button>
        <div className="sub-elbow" />
        <div className="subs">
          {subIds.map((id) => {
            const i = idxOf(id);
            const p = phases[i];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(i)}
                className={cn("sub-chip", i === selectedIndex && "selected")}
              >
                <span className="sc-ico">{p.letter}</span>
                <b>{phaseLabel(p)}&nbsp;{SUB_TITLE[id] ?? p.title}</b>
                <span className="sc-meta">{SUB_DUR[id]}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const cat = (id: string) => categories.find((c) => c.id === id)!;
  const countLabel = (n: number) => `· ${n} ${n === 1 ? "Modul" : "Module"}`;

  return (
    <div className="roadmap">
      {/* Start */}
      <div className="marker"><span className="dot start"><Flag className="h-3 w-3" /> START</span></div>
      <div className="stem" />

      {/* ===== Band 1: Einstieg (mit Verzweigung) ===== */}
      <section className="band einstieg">
        <span className="pill einstieg">{cat("einstieg").label} <span className="num">{countLabel(4)}</span></span>
        <div className="tree">
          <ModCard i={idxOf("phase-1")} />
          <div className="fork-head">
            <span className="branch l" /><span className="branch r" />
            <span className="drop l" /><span className="drop r" />
          </div>
          <div className="fork-cards">
            <ModCard i={idxOf("phase-2")} />
            <ModCard i={idxOf("phase-3")} />
          </div>
          <div className="fork-merge">
            <span className="up l" /><span className="up r" />
            <span className="branch l" /><span className="branch r" />
            <span className="down" />
          </div>
          <ModCard i={idxOf("phase-4")} />
        </div>
      </section>

      <div className="band-link" />

      {/* ===== Band 2: Vorbereitung Live-Markt ===== */}
      <section className="band vorbereitung">
        <span className="pill vorbereitung">{cat("vorbereitung").label} <span className="num">{countLabel(2)}</span></span>
        <div className="tree">
          <ModCard i={idxOf("phase-5")} />
          <div className="conn" />
          <ModCard i={idxOf("phase-6")} />
        </div>
      </section>

      <div className="band-link" />

      {/* ===== Band 3: Findung der Edge ===== */}
      <section className="band edge">
        <span className="pill edge">{cat("edge").label} <span className="num">{countLabel(5)}</span></span>
        <div className="tree">
          <ParentCard number={7} title="Handelsansätze" subIds={["phase-7a", "phase-7b", "phase-7c"]} />
          <div className="conn" />
          <ModCard i={idxOf("phase-8")} />
          <div className="conn" />
          <ModCard i={idxOf("phase-9")} />
          <div className="conn" />
          <ParentCard number={10} title="Umsetzung" subIds={["phase-10a", "phase-10b"]} />
          <div className="conn" />
          <ModCard i={idxOf("phase-11")} />
        </div>
      </section>

      <div className="band-link" />

      {/* ===== Band 4: Finale Phase ===== */}
      <section className="band finale">
        <span className="pill finale">{cat("finale").label} <span className="num">{countLabel(1)}</span></span>
        <div className="tree">
          <ModCard i={idxOf("phase-12")} />
        </div>
      </section>

      {/* Ziel */}
      <div className="stem" />
      <div className="marker"><span className="dot goal"><Trophy className="h-3 w-3" /> ZIEL · Funded Trader</span></div>

      <div className="roadmap-foot">12 Phasen · Dein Weg vom Einstieg zur Researchwelt</div>
    </div>
  );
}
