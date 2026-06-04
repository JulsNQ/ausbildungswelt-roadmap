import { useMemo, useState, useRef, useLayoutEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Check, Lock, Play, Compass, Sparkles, Flag, Trophy, HelpCircle,
  GraduationCap, Activity, Clock, Flame, Target,
} from "lucide-react";
import type { Curriculum, UserProgress, TrackId, Track, ModuleNode } from "@/types";
import { cn } from "@/lib/utils";
import { deriveStatus, nodesByTrack, isLockedByTier, STATUS_LABEL, type Status } from "@/lib/status";
import WegFinder from "@/components/WegFinder";

interface WegeRoadmapProps {
  curriculum: Curriculum;
  progress: UserProgress;
  selectedNodeId?: string;
  onSelectNode: (id: string) => void;
}

const WEG_TRACKS: TrackId[] = ["scalping", "intraday", "bias"];
const GREEN = "#22c55e";
const ROW_H = 120, TOP_Y = 64, EDGE = 46, EXT = 26, CORNER = 14;

function trackMap(curriculum: Curriculum): Record<string, Track> {
  return Object.fromEntries(curriculum.tracks.map((t) => [t.id, t]));
}
function statusBorder(status: Status, color: string) {
  return status === "done" ? GREEN : status === "coming" ? "hsl(var(--destructive))" : status === "locked" ? "hsl(var(--border))" : color;
}

/* ---------- Stations-Punkt ---------- */
function Dot({ status, color }: { status: Status; color: string }) {
  const base = "flex h-8 w-8 items-center justify-center rounded-full border-[3px]";
  if (status === "done") return <span className={base} style={{ background: GREEN, borderColor: GREEN }}><Check className="h-4 w-4 text-white" strokeWidth={3} /></span>;
  if (status === "active")
    return (
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full" style={{ background: color }}>
        <span className="absolute inset-0 rounded-full animate-pulse-ring" style={{ background: color }} />
        <Play className="relative h-4 w-4 text-black" fill="currentColor" />
      </span>
    );
  if (status === "locked") return <span className={cn(base, "border-border bg-muted text-muted-foreground")}><Lock className="h-3.5 w-3.5" /></span>;
  if (status === "coming") return <span className={cn(base, "border-dashed bg-card")} style={{ borderColor: "hsl(var(--destructive))" }} />;
  return <span className={cn(base, "bg-card")} style={{ borderColor: color }} />;
}

/* ---------- Eine Station (Punkt + Label darüber) ---------- */
function Station({
  node, status, x, y, w, segW, color, selected, onClick,
}: { node: ModuleNode; status: Status; x: number; y: number; w: number; segW: number; color: string; selected: boolean; onClick: () => void }) {
  const muted = status === "coming" || status === "locked";
  const border = statusBorder(status, color);
  const labelLeft = x - w / 2;
  return (
    <>
      {/* Label oben */}
      <motion.div
        className="absolute z-10" style={{ left: labelLeft, top: y }}
        initial={{ opacity: 0, y: 4 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.3 }}
      >
        <div style={{ transform: "translateY(calc(-100% - 22px))", width: w }}>
          {status === "active" && (
            <div className="mb-1 text-center">
              <span className="rounded-full px-2 py-0.5 text-[9px] font-extrabold text-black shadow" style={{ background: color }}>DU BIST HIER</span>
            </div>
          )}
          <button
            onClick={onClick}
            className="block w-full rounded-lg border-2 bg-card px-2 py-1.5 text-center text-[10px] font-bold leading-tight shadow-sm transition hover:brightness-110"
            style={{ borderColor: border, color: muted ? "hsl(var(--muted-foreground))" : "hsl(var(--foreground))", ...(selected ? { boxShadow: `0 0 0 2px ${border}` } : {}) }}
            title={node.label}
          >
            {node.label}
            {node.lessonCount ? <span className="ml-1 font-normal text-muted-foreground">· {node.lessonCount}</span> : null}
          </button>
        </div>
      </motion.div>
      {/* Punkt */}
      <motion.div
        className="absolute z-20" style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
        initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ type: "spring", stiffness: 240, damping: 18 }}
      >
        <button onClick={onClick} aria-label={node.label} className="block focus:outline-none"><Dot status={status} color={color} /></button>
      </motion.div>
    </>
  );
}

/* ---------- Metro-Segment (Snake, gerade Segmente + 90°-Ecken) ---------- */
function MetroSegment({
  nodes, progress, color, width, selectedNodeId, onSelectNode, startDelay = 0,
}: {
  nodes: ModuleNode[]; progress: UserProgress; color: string; width: number;
  selectedNodeId?: string; onSelectNode: (id: string) => void; startDelay?: number;
}) {
  if (!nodes.length) return null;
  const PER = Math.max(2, Math.min(5, Math.floor(width / 210)));
  const colW = width / PER;
  const xFor = (c: number) => colW * (c + 0.5);
  const stationPos = (i: number) => {
    const r = Math.floor(i / PER), k = i % PER;
    const c = r % 2 === 0 ? k : PER - 1 - k;
    return { x: xFor(c), y: TOP_Y + r * ROW_H };
  };
  const stations = nodes.map((_, i) => stationPos(i));
  const rows = Math.ceil(nodes.length / PER);
  const labelW = Math.min(colW - 16, 240);
  const H = TOP_Y + (rows - 1) * ROW_H + 50;
  const statuses = nodes.map((n) => deriveStatus(n, progress));

  // Snake direkt über die Stationen (Ecken liegen auf den Stationen, sauber gerundet).
  const buildRoute = (sts: { x: number; y: number }[]) => sts;
  const dirOf = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
    return { x: dx / l, y: dy / l };
  };
  const roundedPath = (pts: { x: number; y: number }[]) => {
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
  };

  let fillTo = -1;
  statuses.forEach((s, i) => { if (s === "done" || s === "active") fillTo = i; });
  const fullD = roundedPath(buildRoute(stations));
  const fillD = fillTo >= 0 ? roundedPath(buildRoute(stations.slice(0, fillTo + 1))) : "";

  return (
    <div className="relative mx-auto" style={{ width, height: H }}>
      <svg className="absolute inset-0" width={width} height={H} style={{ overflow: "visible" }} aria-hidden>
        <path d={fullD} fill="none" stroke="hsl(var(--border))" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {fillD && (
          <>
            <motion.path d={fillD} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: startDelay }} />
            <motion.path d={fillD} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeDasharray="2 22" style={{ filter: `drop-shadow(0 0 2px ${color})` }}
              initial={{ strokeDashoffset: 0 }} animate={{ strokeDashoffset: -240 }} transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: startDelay + 0.8 }} />
          </>
        )}
      </svg>
      {nodes.map((n, i) => (
        <Station key={n.id} node={n} status={statuses[i]} x={stations[i].x} y={stations[i].y} w={labelW} segW={width} color={color}
          selected={n.id === selectedNodeId} onClick={() => onSelectNode(n.id)} />
      ))}
    </div>
  );
}

function CapBadge({ icon, label, sub, color }: { icon: ReactNode; label: string; sub: string; color: string }) {
  return (
    <div className="mx-auto flex w-fit flex-col items-center gap-1 py-1">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border-2" style={{ borderColor: color, color, background: color + "1a" }}>{icon}</span>
      <div className="text-[10px] font-extrabold uppercase tracking-[0.18em]" style={{ color }}>{label}</div>
      <div className="text-[11px] text-muted-foreground">{sub}</div>
    </div>
  );
}
function Connector() { return <div className="mx-auto h-7 w-1 rounded bg-border" />; }
function WegGate({ track, selected, onSelect }: { track: Track; selected: boolean; onSelect: () => void }) {
  return (
    <button onClick={onSelect}
      className={cn("flex min-w-[150px] flex-1 flex-col items-start rounded-xl border-2 p-3 text-left transition", selected ? "bg-card-elevated" : "bg-card hover:bg-card-elevated")}
      style={{ borderColor: selected ? track.color : track.color + "44" }}>
      <span className="text-sm font-extrabold" style={{ color: track.color }}>{track.name}</span>
      {track.forWhom && <span className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{track.forWhom}</span>}
      {selected && <span className="mt-1 text-[10px] font-bold" style={{ color: track.color }}>● dein aktueller Weg</span>}
    </button>
  );
}
function StatCard({ icon, label, value, sub }: { icon: ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="text-primary">{icon}</span>
      </div>
      <div className="text-2xl font-extrabold text-primary">{value}</div>
      <div className="mt-0.5 text-[11px] text-muted-foreground">{sub}</div>
    </div>
  );
}

/* ---------- Main ---------- */
export function WegeRoadmap({ curriculum, progress, selectedNodeId, onSelectNode }: WegeRoadmapProps) {
  const tm = useMemo(() => trackMap(curriculum), [curriculum]);
  const [selectedWeg, setSelectedWeg] = useState<TrackId>(progress.chosenWeg ?? "scalping");
  const [finderOpen, setFinderOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(Math.max(300, Math.min(1160, el.clientWidth)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fundament = tm["fundament"], finale = tm["finale"], mastermind = tm["mastermind"];
  const wegTrack = tm[selectedWeg];
  const fundamentNodes = nodesByTrack(curriculum, "fundament");
  const wegNodes = nodesByTrack(curriculum, selectedWeg);
  const finaleNodes = nodesByTrack(curriculum, "finale");
  const mmNodes = mastermind ? nodesByTrack(curriculum, "mastermind") : [];
  const mmLocked = mmNodes.length > 0 && isLockedByTier(mmNodes[0], progress);
  const primary = "hsl(var(--primary))";
  const totalModules = curriculum.nodes.length;
  const doneModules = progress.completedNodeIds.length;
  const lernpfadPct = totalModules ? Math.round((doneModules / totalModules) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-6xl" ref={containerRef}>
      <div className="mb-4 text-center">
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Deine Ausbildungs-Roadmap</div>
        <h2 className="mt-1 text-2xl font-extrabold text-foreground">Lauf deinen Weg — Schritt für Schritt</h2>
        <p className="mx-auto mt-1 max-w-lg text-sm text-muted-foreground">Folge der Linie von Station zu Station. Du siehst immer, wo du stehst und was als Nächstes kommt.</p>
      </div>

      {fundament && <CapBadge icon={<Flag className="h-5 w-5" />} label="Start · Fundament" sub={`${fundamentNodes.length} Module · für alle Wege`} color={primary} />}
      <MetroSegment nodes={fundamentNodes} progress={progress} color={primary} width={width} selectedNodeId={selectedNodeId} onSelectNode={onSelectNode} startDelay={0.1} />

      <Connector />
      <div className="my-3 flex flex-col items-center gap-3 rounded-2xl border border-primary/30 bg-background-secondary/60 p-4">
        <div className="flex items-center gap-2 rounded-full border border-primary/40 bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
          <Compass className="h-4 w-4" /> Wähle deinen Weg
        </div>
        <button onClick={() => setFinderOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary transition hover:bg-primary/20">
          <HelpCircle className="h-4 w-4" /> Unsicher? Finde deinen Weg in 10 Fragen
        </button>
        <div className="flex w-full max-w-2xl flex-col gap-2 sm:flex-row">
          {WEG_TRACKS.filter((t) => tm[t]).map((t) => (
            <WegGate key={t} track={tm[t]} selected={t === selectedWeg} onSelect={() => setSelectedWeg(t)} />
          ))}
        </div>
        {wegTrack && (
          <p className="text-center text-xs text-muted-foreground">
            Du läufst gerade: <b style={{ color: wegTrack.color }}>{wegTrack.name}</b>{wegTrack.why ? ` — ${wegTrack.why}` : ""}
          </p>
        )}
      </div>
      <Connector />

      {wegTrack && (
        <MetroSegment key={selectedWeg} nodes={wegNodes} progress={progress} color={wegTrack.color} width={width} selectedNodeId={selectedNodeId} onSelectNode={onSelectNode} startDelay={0.15} />
      )}

      {mastermind && (
        <div className="mx-auto my-4 max-w-2xl rounded-2xl border-2 border-dashed p-4" style={{ borderColor: mastermind.color + "66" }}>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Sparkles className="h-4 w-4" style={{ color: mastermind.color }} />
            <h3 className="text-sm font-bold" style={{ color: mastermind.color }}>{mastermind.name}</h3>
            <span className="text-[11px] text-muted-foreground">· läuft parallel zu jedem Weg</span>
            {mmLocked && (
              <span className="ml-auto inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold" style={{ borderColor: mastermind.color, color: mastermind.color }}>
                <Lock className="h-3 w-3" /> Mit Mastermind freischalten
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {mmNodes.map((n) => (
              <button key={n.id} onClick={() => !mmLocked && onSelectNode(n.id)} disabled={mmLocked}
                className={cn("rounded-full border px-3 py-1 text-xs transition", mmLocked ? "cursor-not-allowed text-muted-foreground opacity-60" : "text-foreground hover:bg-card-elevated")}
                style={{ borderColor: mastermind.color + "55" }}>
                {n.label}{n.comingSoon ? " · bald" : ""}
              </button>
            ))}
          </div>
        </div>
      )}

      <Connector />
      <MetroSegment nodes={finaleNodes} progress={progress} color={primary} width={width} selectedNodeId={selectedNodeId} onSelectNode={onSelectNode} startDelay={0.2} />
      {finale && <CapBadge icon={<Trophy className="h-5 w-5" />} label="Ziel · Finale" sub="Echtgeld · Skalierung · Abschluss" color={primary} />}

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon={<GraduationCap className="h-4 w-4" />} label="Lernpfad" value={`${lernpfadPct}%`} sub={`${doneModules}/${totalModules} Module`} />
        <StatCard icon={<Activity className="h-4 w-4" />} label="XP-Verlauf" value="2.257" sub="Heute +5 XP" />
        <StatCard icon={<Clock className="h-4 w-4" />} label="Watchtime" value="8,0 h" sub="diese Woche" />
        <StatCard icon={<Flame className="h-4 w-4" />} label="Lern-Serie" value="1 Tag" sub="Bestwert 4 Tage" />
        <StatCard icon={<Target className="h-4 w-4" />} label="Beste Lernzeit" value="02:00" sub="Nacht" />
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-border pt-4 text-[11px] text-muted-foreground">
        {(["done", "active", "available", "coming", "locked"] as Status[]).map((s) => (
          <span key={s} className="flex items-center gap-1.5"><span className="scale-75"><Dot status={s} color={primary} /></span> {STATUS_LABEL[s]}</span>
        ))}
      </div>

      <WegFinder open={finderOpen} onOpenChange={setFinderOpen} curriculum={curriculum} onOpenWeg={(t) => setSelectedWeg(t)} />
    </div>
  );
}

export default WegeRoadmap;
