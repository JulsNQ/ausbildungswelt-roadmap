"use client";

// Metro-/Netzplan-Ansicht: eine durchgehende Linie fädelt von links nach rechts
// und in die nächste Reihe weiter direkt DURCH die Stationskarten — die Linie
// verschwindet hinter der (deckenden) Karte und tauct in den Lücken wieder auf,
// wie ein U-Bahn-Plan. Einheitliche Kartenhöhe, ruhiges Raster.

import { useRef, useState, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { Check, Play, Flag, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { phases } from "@/data/phases";
import { usePhaseProgress } from "@/lib/phase-progress";
import { GREEN, PhaseIcon } from "@/components/phase-ui";

interface MetroMapProps {
  selectedNum: number;
  onSelect: (n: number) => void;
}

const TOP_Y = 60, CARD_H = 60, ROW_GAP = 60, CORNER = 16;
const ROW_H = CARD_H + ROW_GAP;

type Pt = { x: number; y: number };
type Status = "done" | "current" | "todo";

function dirOf(a: Pt, b: Pt) {
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
  return { x: dx / l, y: dy / l };
}

/** Pfad durch die Kartenmittelpunkte mit weich gerundeten 90°-Ecken. */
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

function StatusBadge({ status, n }: { status: Status; n: number }) {
  if (status === "done") {
    return <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: GREEN }}><Check className="h-4 w-4 text-white" strokeWidth={3} /></span>;
  }
  if (status === "current") {
    return (
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40" />
        <Play className="relative h-3.5 w-3.5 text-primary-foreground" fill="currentColor" />
      </span>
    );
  }
  return <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-border bg-background-secondary text-xs font-extrabold text-muted-foreground">{n}</span>;
}

function Cap({ icon, label, x, y }: { icon: React.ReactNode; label: string; x: number; y: number }) {
  return (
    <div className="absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
      <span className="inline-flex items-center gap-1 rounded-full border border-primary/50 bg-card px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary shadow-sm">
        {icon} {label}
      </span>
    </div>
  );
}

export default function MetroMap({ selectedNum, onSelect }: MetroMapProps) {
  const prog = usePhaseProgress();
  const currentNum = prog.currentPhaseNumber(phases);

  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(760);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(Math.max(300, Math.min(1060, el.clientWidth)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const PER = Math.max(2, Math.min(4, Math.floor(width / 250)));
  const colW = width / PER;
  const cardW = Math.min(colW - 22, 250);
  const xFor = (c: number) => colW * (c + 0.5);
  const posOf = (i: number): Pt => {
    const r = Math.floor(i / PER), k = i % PER;
    const c = r % 2 === 0 ? k : PER - 1 - k;
    return { x: xFor(c), y: TOP_Y + r * ROW_H };
  };

  const centers = phases.map((_, i) => posOf(i));
  const rows = Math.ceil(phases.length / PER);
  const H = TOP_Y + (rows - 1) * ROW_H + CARD_H / 2 + 42;

  const statuses: Status[] = phases.map((p) =>
    prog.phaseDone(p) ? "done" : p.number === currentNum ? "current" : "todo",
  );
  let lastDone = -1;
  statuses.forEach((s, i) => { if (s === "done") lastDone = i; });

  const fullD = roundedPath(centers);
  const doneD = lastDone >= 0 ? roundedPath(centers.slice(0, lastDone + 1)) : "";

  const first = centers[0], last = centers[centers.length - 1];

  return (
    <div ref={ref} className="w-full">
      <div className="relative mx-auto" style={{ width, height: H }}>
        {/* Linie fädelt hinter den Karten durch */}
        <svg className="absolute inset-0" width={width} height={H} style={{ overflow: "visible" }} aria-hidden>
          <path d={fullD} fill="none" stroke="hsl(var(--border))" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          {doneD && (
            <motion.path d={doneD} fill="none" stroke={GREEN} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
          )}
        </svg>

        <Cap icon={<Flag className="h-3 w-3" />} label="Start" x={first.x} y={first.y - CARD_H / 2 - 18} />

        {/* Stationskarten (deckend, damit die Linie sauber „durchfädelt") */}
        {phases.map((p, i) => {
          const st = statuses[i];
          const selected = p.number === selectedNum;
          const { x, y } = centers[i];
          const accent = st === "done" ? GREEN : st === "current" ? "hsl(var(--primary))" : selected ? "hsl(var(--primary))" : "hsl(var(--border))";
          return (
            <motion.button
              key={p.id}
              onClick={() => onSelect(p.number)}
              title={p.title}
              aria-label={`Phase ${p.number}: ${p.title}`}
              className={cn("absolute z-10 flex items-center gap-2.5 rounded-xl border bg-card px-3 text-left shadow-sm transition hover:bg-card-elevated", selected && "border-2")}
              style={{ left: x - cardW / 2, top: y - CARD_H / 2, width: cardW, height: CARD_H, borderColor: accent, ...(selected ? { boxShadow: "0 0 0 3px hsl(var(--primary)/0.15)" } : {}) }}
              initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.28, delay: i * 0.04 }}
            >
              <StatusBadge status={st} n={p.number} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-primary">
                  <PhaseIcon n={p.number} className="h-2.5 w-2.5" /> Phase {p.number}
                </span>
                <span className="mt-0.5 line-clamp-2 text-[11px] font-bold leading-tight text-foreground">{p.title}</span>
              </span>
            </motion.button>
          );
        })}

        <Cap icon={<Trophy className="h-3 w-3" />} label="Ziel" x={last.x} y={last.y + CARD_H / 2 + 18} />
      </div>

      {/* Legende */}
      <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: GREEN }} /> Erledigt</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-primary" /> Aktuell</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border-2 border-border bg-background-secondary" /> Offen</span>
      </div>
    </div>
  );
}
