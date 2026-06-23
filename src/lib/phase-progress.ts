"use client";

// Phasen-Abschluss = bestandene Abschlussprüfungen je Modul.
// Die bestandenen Prüfungen kommen als Menge von Curriculum-Node-IDs herein
// (`passed`) – in der echten Plattform die realen Prüfungsergebnisse, in der
// Demo die `completedNodeIds` aus dem Beispiel-Fortschritt. Der Nutzer hakt NICHTS
// selbst ab. Eine Phase ist abgeschlossen (→ nächste Phase frei), wenn alle
// erfassbaren Module bestanden sind.
//
// Davon getrennt: die eigenen Praxis-Aufgaben (Phase 3 & 4) darf der Nutzer
// selbst abhaken – dafür der localStorage-Hook `usePhaseProgress` (To-Dos).

import { useCallback, useEffect, useState } from "react";
import type { LeitfadenPhase } from "@/data/phases";
import { findNodeIdForModule } from "@/lib/module-links";

// ---------------------------------------------------------------------------
// Prüfungs-/Abschluss-Logik (rein, datengetrieben aus `passed`)
// ---------------------------------------------------------------------------

/** Node-ID je Modul einer Phase (undefined = nicht auf ein Modul mappbar). */
export function phaseModuleNodeIds(phase: LeitfadenPhase): (string | undefined)[] {
  const out: (string | undefined)[] = [];
  for (const g of phase.theory) {
    for (const m of g.modules) out.push(findNodeIdForModule(m, g.group));
  }
  return out;
}

/** Erfassbare Module einer Phase und davon bestandene. */
export function phaseExamStats(phase: LeitfadenPhase, passed: Set<string>): { passed: number; total: number } {
  let total = 0;
  let done = 0;
  for (const id of phaseModuleNodeIds(phase)) {
    if (!id) continue; // nicht erfassbar → zählt nicht in die Quote
    total++;
    if (passed.has(id)) done++;
  }
  return { passed: done, total };
}

/** Ist ein einzelnes Modul (per Node-ID) bestanden? */
export function isModulePassed(nodeId: string | undefined, passed: Set<string>): boolean {
  return Boolean(nodeId && passed.has(nodeId));
}

/**
 * Phase abgeschlossen = alle erfassbaren Module bestanden.
 * Fail-open: hat eine Phase keine erfassbaren Module, blockiert sie nicht.
 */
export function isPhaseComplete(phase: LeitfadenPhase, passed: Set<string>): boolean {
  const { passed: done, total } = phaseExamStats(phase, passed);
  return total === 0 ? true : done === total;
}

/** 0-basierter Index der ersten noch nicht abgeschlossenen Phase. */
export function currentPhaseIndex(phases: LeitfadenPhase[], passed: Set<string>): number {
  if (phases.length === 0) return 0;
  const idx = phases.findIndex((p) => !isPhaseComplete(p, passed));
  return idx === -1 ? phases.length - 1 : idx;
}

/** Nummer der aktuellen (ersten offenen) Phase. */
export function currentPhaseNumber(phases: LeitfadenPhase[], passed: Set<string>): number {
  const first = phases.find((p) => !isPhaseComplete(p, passed));
  if (first) return first.number;
  const last = phases[phases.length - 1];
  return last ? last.number : 1;
}

/** Gesamtfortschritt in Prozent über alle erfassbaren Module. */
export function overallPct(phases: LeitfadenPhase[], passed: Set<string>): number {
  let total = 0;
  let done = 0;
  for (const p of phases) {
    const s = phaseExamStats(p, passed);
    total += s.total;
    done += s.passed;
  }
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

// ---------------------------------------------------------------------------
// Praxis-Aufgaben: eigenständiges Abhaken (localStorage)
// ---------------------------------------------------------------------------

const STORAGE_KEY = "abw:todos";

/** Eindeutiger Schlüssel für eine Praxis-Aufgabe einer Phase. */
export function todoKey(phaseId: string, todoIndex: number): string {
  return `${phaseId}:${todoIndex}`;
}

function readStored(): Set<string> {
  if (typeof window === "undefined") return new Set<string>();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set<string>();
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return new Set<string>(parsed.filter((v): v is string => typeof v === "string"));
    }
    return new Set<string>();
  } catch {
    return new Set<string>();
  }
}

function writeStored(set: Set<string>): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    /* localStorage nicht verfügbar – still ignorieren */
  }
}

export interface UsePhaseTodos {
  toggleTodo(key: string): void;
  isTodoDone(key: string): boolean;
}

export function usePhaseProgress(): UsePhaseTodos {
  const [done, setDone] = useState<Set<string>>(() => new Set<string>());

  useEffect(() => {
    setDone(readStored());
  }, []);

  useEffect(() => {
    function onStorage(e: StorageEvent): void {
      if (e.key === STORAGE_KEY) setDone(readStored());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleTodo = useCallback((key: string): void => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      writeStored(next);
      return next;
    });
  }, []);

  const isTodoDone = useCallback((key: string): boolean => done.has(key), [done]);

  return { toggleTodo, isTodoDone };
}
