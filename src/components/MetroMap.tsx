"use client";

// Metro-/Netzplan-Ansicht: eine durchgehende Linie fädelt von links nach rechts
// und in die nächste Reihe weiter direkt DURCH die Stationskarten — die Linie
// verschwindet hinter der (deckenden) Karte und taucht in den Lücken wieder auf,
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

const TOP_Y = 64, CARD_H = 64, ROW_GAP = 66, CORNER = 18;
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
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-glow-success" style={{ background: GREEN }}>
        <Check className="h-4 w-4 text-white" strokeWidth={3} />
      </span>
    );
  }
  if (status === "current") {
    return (
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-primary-glow to-primary shadow-glow-sm">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40" />
        <Play className="relative h-3.5 w-3.5 text-primary-foreground" fill="currentColor" />
      </span>
    );
  }
  return <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[hsl(var(--glass-border))] bg-background-secondary font-mono text-xs font-bold text-muted-foreground">{n}</span>;
}

function Cap({ icon, label, x, y }: { icon: React.ReactNode; label: string; x: number; y: number }) {
  return (
    <div className="absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
      <span className="glass eyebrow inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-primary">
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
  const cardW = Math.min(colW - 22, 258);
  const xFor = (c: number) => colW * (c + 0.5);
  const posOf = (i: number): Pt => {
    const r = Math.floor(i / PER), k = i % PER;
    const c = r % 2 === 0 ? k : PER - 1 - k;
    return { x: xFor(c), y: TOP_Y + r * ROW_H };
  };

  const centers = phases.map((_, i) => posOf(i));
  const rows = Math.ceil(phases.length / PER);
  const H = TOP_Y + (rows - 1) * ROW_H + CARD_H / 2 + 46;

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
          <defs>
            <linearGradient id="abw-done" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={GREEN} />
              <stop offset="100%" stopColor="hsl(var(--success-glow))" />
            </linearGradient>
          </defs>
          {/* Grund-Linie */}
          <path d={fullD} fill="none" stroke="hsl(var(--border))" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          {/* Animierter „Flow" auf der ganzen Strecke (dezent) */}
          <path d={fullD} fill="none" stroke="hsl(var(--primary)/0.5)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="1 18" className="animate-flow-dash" />
          {/* Erledigter Abschnitt mit Glow */}
          {doneD && (
            <motion.path d={doneD} fill="none" stroke="url(#abw-done)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
              style={{ filter: `drop-shadow(0 0 6px ${GREEN}88)` }}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} />
          )}
        </svg>

        <Cap icon={<Flag className="h-3 w-3" />} label="Start" x={first.x} y={first.y - CARD_H / 2 - 20} />

        {/* Stationskarten (deckend, damit die Linie sauber „durchfädelt") */}
        {phases.map((p, i) => {
          const st = statuses[i];
          const selected = p.number === selectedNum;
          const glow = st === "current" || selected;
          const { x, y } = centers[i];
          const accent = st === "done" ? GREEN : glow ? "hsl(var(--primary))" : "hsl(var(--glass-border))";
          const shadow = glow
            ? "0 0 0 1px hsl(var(--primary)/0.45), 0 16px 38px -14px hsl(var(--primary)/0.55)"
            : st === "done"
              ? `0 0 0 1px ${GREEN}44, 0 14px 34px -18px ${GREEN}55`
              : "0 14px 32px -20px hsl(0 0% 0% / 0.9)";
          return (
            <motion.button
              key={p.id}
              onClick={() => onSelect(p.number)}
              title={p.title}
              aria-label={`Phase ${p.number}: ${p.title}`}
              className={cn("absolute z-10 flex items-center gap-2.5 rounded-2xl px-3.5 text-left transition-transform duration-200 hover:-translate-y-0.5")}
              style={{
                left: x - cardW / 2,
                top: y - CARD_H / 2,
                width: cardW,
                height: CARD_H,
                background: "linear-gradient(180deg, hsl(0 0% 100% / 0.05), hsl(0 0% 100% / 0) 62%), hsl(var(--card))",
                border: `1px solid ${accent}`,
                boxShadow: shadow,
              }}
              initial={{ opacity: 0, scale: 0.92, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.32, delay: i * 0.045, ease: [0.16, 1, 0.3, 1] }}
            >
              <StatusBadge status={st} n={p.number} />
              <span className="min-w-0 flex-1">
                <span className="eyebrow flex items-center gap-1 text-[9px] tracking-[0.16em] text-primary">
                  <PhaseIcon n={p.number} className="h-2.5 w-2.5" /> Phase {p.number}
                </span>
                <span className="mt-1 line-clamp-2 text-[11.5px] font-bold leading-tight text-foreground">{p.title}</span>
              </span>
            </motion.button>
          );
        })}

        <Cap icon={<Trophy className="h-3 w-3" />} label="Ziel" x={last.x} y={last.y + CARD_H / 2 + 20} />
      </div>

      {/* Legende */}
      <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full shadow-glow-success" style={{ background: GREEN }} /> Erledigt</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primary shadow-glow-sm" /> Aktuell</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-[hsl(var(--glass-border))] bg-background-secondary" /> Offen</span>
      </div>
    </div>
  );
}
