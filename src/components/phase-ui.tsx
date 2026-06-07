"use client";

// Gemeinsame Phasen-UI-Bausteine, von Stepper- und Metro-Ansicht genutzt.

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, Flag, BookOpen, Wrench, Eye, Layers, Crosshair, Focus,
  UserCog, ClipboardList, TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const GREEN = "#22c55e";

export const PHASE_ICONS = [
  Flag, BookOpen, Wrench, Eye, Layers, Crosshair, Focus, UserCog, ClipboardList, TrendingUp,
];

export function PhaseIcon({ n, className }: { n: number; className?: string }) {
  const C = PHASE_ICONS[(n - 1) % PHASE_ICONS.length] ?? BookOpen;
  return <C className={className} />;
}

export function ProgressRing({ pct }: { pct: number }) {
  const r = 17, c = 2 * Math.PI * r;
  return (
    <div className="relative h-12 w-12 shrink-0">
      <svg viewBox="0 0 44 44" className="h-12 w-12 -rotate-90">
        <defs>
          <linearGradient id="abw-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary-glow))" />
            <stop offset="100%" stopColor="hsl(var(--primary))" />
          </linearGradient>
        </defs>
        <circle cx="22" cy="22" r={r} fill="none" stroke="hsl(var(--secondary))" strokeWidth="3.5" />
        <motion.circle cx="22" cy="22" r={r} fill="none" stroke="url(#abw-ring)" strokeWidth="3.5" strokeLinecap="round"
          strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - pct / 100) }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: "drop-shadow(0 0 4px hsl(var(--primary)/0.55))" }} />
      </svg>
      <span className="nums absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-foreground">{pct}%</span>
    </div>
  );
}

export function Collapsible({ title, icon, children, defaultOpen = false }: { title: string; icon: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm font-bold text-foreground transition hover:bg-[hsl(0_0%_100%/0.03)]">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">{icon}</span>
        {title}
        <ChevronDown className={cn("ml-auto h-4 w-4 text-muted-foreground transition", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-4 pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
