"use client";

import { useCallback, useEffect, useState } from "react";
import type { LeitfadenPhase } from "@/data/phases";

const STORAGE_KEY = "abw:todos";

/** Erzeugt den eindeutigen Schlüssel für ein To-Do einer Phase. */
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

export interface UsePhaseProgress {
  doneTodos: Set<string>;
  toggleTodo(key: string): void;
  isTodoDone(key: string): boolean;
  phaseDonePct(phase: LeitfadenPhase): number;
  phaseDone(phase: LeitfadenPhase): boolean;
  currentPhaseNumber(phases: LeitfadenPhase[]): number;
  overallPct(phases: LeitfadenPhase[]): number;
}

/** Berechnet die erledigten To-Dos einer Phase anhand des aktuellen Sets. */
function countPhaseDone(set: Set<string>, phase: LeitfadenPhase): number {
  let done = 0;
  for (let i = 0; i < phase.todos.length; i++) {
    if (set.has(todoKey(phase.id, i))) done++;
  }
  return done;
}

/** Prozentualer Fortschritt einer Phase (0–100, auf ganze Zahl gerundet). */
function pctForPhase(set: Set<string>, phase: LeitfadenPhase): number {
  const total = phase.todos.length;
  if (total === 0) return 0;
  return Math.round((countPhaseDone(set, phase) / total) * 100);
}

/** Phase gilt als abgeschlossen, wenn alle To-Dos erledigt sind. Ohne To-Dos: false. */
function isPhaseDone(set: Set<string>, phase: LeitfadenPhase): boolean {
  const total = phase.todos.length;
  if (total === 0) return false;
  return countPhaseDone(set, phase) === total;
}

export function usePhaseProgress(): UsePhaseProgress {
  const [doneTodos, setDoneTodos] = useState<Set<string>>(() => new Set<string>());
  const [hydrated, setHydrated] = useState(false);

  // Nach dem Mount aus localStorage hydratisieren (SSR-sicher).
  useEffect(() => {
    setDoneTodos(readStored());
    setHydrated(true);
  }, []);

  // Änderungen anderer Tabs übernehmen.
  useEffect(() => {
    function onStorage(e: StorageEvent): void {
      if (e.key === STORAGE_KEY) setDoneTodos(readStored());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleTodo = useCallback((key: string): void => {
    setDoneTodos((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      writeStored(next);
      return next;
    });
  }, []);

  const isTodoDone = useCallback(
    (key: string): boolean => doneTodos.has(key),
    [doneTodos],
  );

  const phaseDonePct = useCallback(
    (phase: LeitfadenPhase): number => pctForPhase(doneTodos, phase),
    [doneTodos],
  );

  const phaseDone = useCallback(
    (phase: LeitfadenPhase): boolean => isPhaseDone(doneTodos, phase),
    [doneTodos],
  );

  const currentPhaseNumber = useCallback(
    (phases: LeitfadenPhase[]): number => {
      const first = phases.find((p) => !isPhaseDone(doneTodos, p));
      if (first) return first.number;
      // Alle Phasen erledigt → letzte Phase als „aktuell“.
      const last = phases[phases.length - 1];
      return last ? last.number : 1;
    },
    [doneTodos],
  );

  const overallPct = useCallback(
    (phases: LeitfadenPhase[]): number => {
      let total = 0;
      let done = 0;
      for (const phase of phases) {
        total += phase.todos.length;
        done += countPhaseDone(doneTodos, phase);
      }
      if (total === 0) return 0;
      return Math.round((done / total) * 100);
    },
    [doneTodos],
  );

  // hydrated wird absichtlich nicht exportiert, verhindert aber unbenutzt-Warnung
  // und kann für künftiges SSR-Skeleton genutzt werden.
  void hydrated;

  return {
    doneTodos,
    toggleTodo,
    isTodoDone,
    phaseDonePct,
    phaseDone,
    currentPhaseNumber,
    overallPct,
  };
}
