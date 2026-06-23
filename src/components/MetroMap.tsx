"use client";

// Kompakte Metro-/Netzplan-Ansicht im App-Look: eine durchgehende Linie fädelt
// serpentinenartig (mehrspaltig) DURCH die Stationskarten in Reihenfolge
// 1→2→3→4→… — keine Gabelung. Sequentielles Gating: vor der aktuellen Phase =
// erledigt (grün), aktuelle = orange (pulsiert), danach = Kategorie-Farbe.
// Animationen: laufende Punkte auf der Linie + Puls an der aktuellen Station +
// gestaffelter Auftritt + grüner Done-Pfad zeichnet sich. Theme-adaptiv.

import { useRef, useState, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { Check, Play, Flag, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { phases, phaseLabel, categories, type LeitfadenPhase } from "@/data/phases";
import { currentPhaseIndex } from "@/lib/phase-progress";
import { GREEN, PhaseIcon, categoryColor } from "@/components/phase-ui";

interface MetroMapProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
  completedNodeIds?: string[];
}

const TOP = 38;
const CARD_H = 66;
const SUB_CARD_H = 56;
const SUB_GAP = 10;
const ROW_V_GAP = 64;
const CORNER = 18;

type Pt = { x: number; y: number };
type Status = "done" | "current" | "todo";

interface Slot { number: number; entries: { phase: LeitfadenPhase; index: number }[]; }

function dirOf(a: Pt, b: Pt) {
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
  return { x: dx / l, y: dy / l };
}

function roundedPath(pts: Pt[]): string {
  if (pts.length < 2) return pts.length ? `M ${pts[0].x} ${pts[0].y}` : "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
    const d1 = dirOf(p0, p1), d2 = dirOf(p1, p2);
    const segIn = Math.hypot(p1.x - p0.x, p1.y - p0.y), segOut = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const rr = Math.min(CORNER, segIn / 2, segOut / 2);
    d += ` L ${p1.x - d1.x * rr} ${p1.y - d1.y * rr} Q ${p1.x} ${p1.y} ${p1.x + d2.x * rr} ${p1.y + d2.y * rr}`;
  }
  const last = pts[pts.length - 1];
  return d + ` L ${last.x} ${last.y}`;
}

function buildSlots(): Slot[] {
  const slots: Slot[] = [];
  phases.forEach((phase, index) => {
    const last = slots[slots.length - 1];
    if (last && last.number === phase.number) last.entries.push({ phase, index });
    else slots.push({ number: phase.number, entries: [{ phase, index }] });
  });
  return slots;
}

function slotHeight(s: Slot): number {
  const n = s.entries.length;
  return n === 1 ? CARD_H : n * SUB_CARD_H + (n - 1) * SUB_GAP;
}

function StatusBadge({ status, label }: { status: Status; label: string }) {
  if (status === "done") {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: GREEN, color: "#0a1f10" }}>
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    );
  }
  if (status === "current") {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: "hsl(var(--primary))", color: "#121212" }}>
        <Play className="h-3 w-3" fill="currentColor" />
      </span>
    );
  }
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold"
      style={{ background: "var(--tv-statusbadge-bg)", borderColor: "var(--tv-statusbadge-border)", color: "var(--tv-xmuted)" }}>
      {label}
    </span>
  );
}

function Cap({ icon, label, x, y, tone }: { icon: React.ReactNode; label: string; x: number; y: number; tone: "start" | "goal" }) {
  const color = tone === "start" ? GREEN : "var(--tv-gold)";
  const border = tone === "start" ? "rgba(34,197,94,0.4)" : "rgba(246,168,35,0.45)";
  return (
    <div className="absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
      <span className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-semibold"
        style={{ background: "var(--tv-chip)", border: `1px solid ${border}`, color }}>
        {icon} {label}
      </span>
    </div>
  );
}

export default function MetroMap({ selectedIndex, onSelect, completedNodeIds }: MetroMapProps) {
  const passed = new Set(completedNodeIds ?? []);
  const currentIndex = currentPhaseIndex(phases, passed);
  // Sequentielles Gating (kein fail-open-Grün hinter der aktuellen Phase).
  const statusOf = (index: number): Status => index < currentIndex ? "done" : index === currentIndex ? "current" : "todo";

  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(960);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(Math.max(300, Math.min(1180, el.clientWidth)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const slots = buildSlots();
  // Schmale Screens: eine Spalte (volle, gut lesbare Kartenbreite).
  const PER = width < 460 ? 1 : Math.max(2, Math.min(4, Math.floor(width / 270)));
  const colW = width / PER;
  const cardW = PER === 1 ? Math.min(colW - 8, 320) : Math.min(colW - 24, 270);
  const xFor = (c: number) => colW * (c + 0.5);

  const rowColOf = (slotIdx: number) => {
    const r = Math.floor(slotIdx / PER), k = slotIdx % PER;
    const c = r % 2 === 0 ? k : PER - 1 - k;
    return { r, c };
  };

  const rows = Math.ceil(slots.length / PER);
  const rowH: number[] = [];
  for (let r = 0; r < rows; r++) {
    let h = CARD_H;
    slots.forEach((s, si) => { if (Math.floor(si / PER) === r) h = Math.max(h, slotHeight(s)); });
    rowH[r] = h;
  }
  const rowCenterY: number[] = [];
  let acc = TOP;
  for (let r = 0; r < rows; r++) { rowCenterY[r] = acc + rowH[r] / 2; acc += rowH[r] + ROW_V_GAP; }
  const H = acc - ROW_V_GAP + 48;

  const slotCenter = (slotIdx: number): Pt => {
    const { r, c } = rowColOf(slotIdx);
    return { x: xFor(c), y: rowCenterY[r] };
  };
  const centers = slots.map((_, i) => slotCenter(i));

  // Done-Linie bis zum letzten Slot, dessen Einträge ALLE vor der aktuellen Phase liegen.
  let lastDone = -1;
  slots.forEach((s, i) => { if (s.entries.every((e) => e.index < currentIndex)) lastDone = i; });

  const fullD = roundedPath(centers);
  const doneD = lastDone >= 0 ? roundedPath(centers.slice(0, lastDone + 1)) : "";

  const first = centers[0], last = centers[centers.length - 1];
  const firstSlotH = slotHeight(slots[0]);
  const lastSlotH = slotHeight(slots[slots.length - 1]);

  const strands = slots
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => s.entries.length > 1)
    .map(({ s, i }) => {
      const center = centers[i];
      const sh = slotHeight(s);
      return {
        key: s.number,
        x: center.x,
        y1: center.y - sh / 2 + SUB_CARD_H / 2,
        y2: center.y + sh / 2 - SUB_CARD_H / 2,
        color: `hsl(${categoryColor(s.entries[0].phase.category)} / 0.55)`,
      };
    });

  return (
    <div ref={ref} className="w-full">
      <div className="relative mx-auto" style={{ width, height: H }}>
        <svg className="absolute inset-0" width={width} height={H} style={{ overflow: "visible" }} aria-hidden>
          {/* Grundlinie */}
          <path d={fullD} fill="none" stroke="hsl(var(--border))" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          {/* Unterphasen-Stränge */}
          {strands.map((s) => (
            <line key={s.key} x1={s.x} y1={s.y1} x2={s.x} y2={s.y2} stroke={s.color} strokeWidth={3} strokeLinecap="round" />
          ))}
          {/* Laufende Punkte (Animation entlang der gesamten Linie) */}
          <path d={fullD} fill="none" stroke="hsl(var(--primary))" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="2 14" className="tv-flow" style={{ opacity: 0.5 }} />
          {/* Erledigter Abschnitt zeichnet sich */}
          {doneD && (
            <motion.path d={doneD} fill="none" stroke={GREEN} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
          )}
        </svg>

        <Cap tone="start" icon={<Flag className="h-3 w-3" />} label="Start" x={first.x} y={first.y - firstSlotH / 2 - 22} />

        {slots.map((slot, si) => {
          const center = centers[si];
          const multi = slot.entries.length > 1;
          const ch = multi ? SUB_CARD_H : CARD_H;
          const sh = slotHeight(slot);
          const stackTop = center.y - sh / 2;

          return slot.entries.map((entry, j) => {
            const p = entry.phase;
            const st = statusOf(entry.index);
            const selected = entry.index === selectedIndex;
            const catTrip = categoryColor(p.category);
            const accent = st === "done" ? GREEN : st === "current" ? "hsl(var(--primary))" : `hsl(${catTrip})`;
            const border = selected ? accent
              : st === "done" ? `${GREEN}66`
                : st === "current" ? accent
                  : `hsl(${catTrip} / 0.5)`;
            const shadow = selected
              ? `0 0 0 2px ${accent}, var(--tv-card-shadow)`
              : st === "current"
                ? `0 0 0 1px ${accent}, var(--tv-card-shadow)`
                : "var(--tv-card-shadow)";
            const cardTop = stackTop + j * (ch + SUB_GAP);

            return (
              <motion.button
                key={p.id}
                onClick={() => onSelect(entry.index)}
                title={p.title}
                aria-label={`Phase ${phaseLabel(p)}: ${p.title}`}
                aria-current={selected ? "true" : undefined}
                className={cn("absolute z-10 flex items-center gap-2.5 rounded-2xl px-3.5 text-left transition-transform duration-200 hover:-translate-y-0.5")}
                style={{
                  left: center.x - cardW / 2, top: cardTop, width: cardW, height: ch,
                  background: "hsl(var(--card))",
                  border: `1px solid ${border}`,
                  borderLeft: `3px solid ${accent}`,
                  boxShadow: shadow,
                }}
                initial={{ opacity: 0, scale: 0.94, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.3, delay: entry.index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                {st === "current" && (
                  <span aria-hidden className="pointer-events-none absolute -inset-px rounded-2xl"
                    style={{ boxShadow: "0 0 0 2px hsl(var(--primary))", animation: "tv-glow-pulse 2.2s ease-in-out infinite" }} />
                )}
                <StatusBadge status={st} label={phaseLabel(p)} />
                <span className="relative min-w-0 flex-1">
                  <span className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.12em]" style={{ color: accent }}>
                    <PhaseIcon n={p.number} className="h-2.5 w-2.5" /> Phase {phaseLabel(p)}
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-[11.5px] font-semibold leading-tight" style={{ color: "var(--tv-text)" }}>{p.title}</span>
                </span>
              </motion.button>
            );
          });
        })}

        <Cap tone="goal" icon={<Trophy className="h-3 w-3" />} label="Ziel" x={last.x} y={last.y + lastSlotH / 2 + 22} />
      </div>

      {/* Legende */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px]" style={{ color: "var(--tv-muted)" }}>
          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: GREEN, color: "#0a1f10" }}><Check className="h-3 w-3" strokeWidth={3} /></span>
            Erledigt
          </span>
          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: "hsl(var(--primary))", color: "#121212" }}><Play className="h-2.5 w-2.5" fill="currentColor" /></span>
            Aktuell
          </span>
          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border text-[9px] font-bold" style={{ background: "var(--tv-statusbadge-bg)", borderColor: "var(--tv-statusbadge-border)", color: "var(--tv-xmuted)" }}>12</span>
            Offen
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 border-t pt-3 text-[11px]" style={{ borderColor: "var(--tv-line)", color: "var(--tv-muted)" }}>
          {categories.map((c) => (
            <span key={c.id} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: `hsl(${c.color})` }} />
              <span className="font-medium" style={{ color: "var(--tv-text)" }}>{c.label}</span>
              <span style={{ color: "var(--tv-xmuted)" }}>· {c.range}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
