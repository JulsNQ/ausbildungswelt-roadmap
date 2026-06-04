"use client";

// Gemeinsame Phasen-UI-Bausteine, von Stepper- und Metro-Ansicht genutzt.

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, Flag, BookOpen, Wrench, Eye, Layers, Crosshair, Focus,
  UserCog, TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const GREEN = "#22c55e";

export const PHASE_ICONS = [
  Flag, BookOpen, Wrench, Eye, Layers, Crosshair, Focus, UserCog, TrendingUp,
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
        <circle cx="22" cy="22" r={r} fill="none" stroke="hsl(var(--secondary))" strokeWidth="4" />
        <motion.circle cx="22" cy="22" r={r} fill="none" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round"
          strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - pct / 100) }} transition={{ duration: 0.6 }} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-foreground">{pct}%</span>
    </div>
  );
}

export function Collapsible({ title, icon, children, defaultOpen = false }: { title: string; icon: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-border bg-background-secondary/60">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-bold text-foreground">
        <span className="text-primary">{icon}</span>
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
