"use client";

// Buddy-Match: prominente Karte + Folgeseite (Modal) mit Kriterien-Formular.
// Der Nutzer wählt Markt, Ansatz und Handelszeit; die Auswahl wird lokal
// gespeichert ("abw:buddy"), damit er im Hintergrund automatisch mit
// passenden Tradern auf Augenhöhe gematcht werden kann.

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Users, X, Check, Clock, LineChart, Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { buddyNote } from "@/data/phases";

const STORAGE_KEY = "abw:buddy";

const MARKETS = ["ES", "NQ"] as const;
const APPROACHES = ["Scalping", "Bias", "Intraday"] as const;
const TIMES = [
  "EU-Session (9–11 Uhr)",
  "US-Session (15–18 Uhr)",
  "Abend (19–21:30 Uhr)",
] as const;

interface BuddyCriteria {
  markets: string[];
  approaches: string[];
  times: string[];
}

/** Auswahl toggeln (Mehrfachauswahl). */
function toggleValue(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((v) => v !== value)
    : [...list, value];
}

/** SSR-sicher gespeicherte Auswahl laden. */
function loadCriteria(): BuddyCriteria | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<BuddyCriteria>;
    return {
      markets: Array.isArray(parsed.markets) ? parsed.markets : [],
      approaches: Array.isArray(parsed.approaches) ? parsed.approaches : [],
      times: Array.isArray(parsed.times) ? parsed.times : [],
    };
  } catch {
    return null;
  }
}

/** Auswahl-Chips einer Gruppe (Mehrfachauswahl, barrierearm via aria-pressed). */
function ChipGroup({
  label,
  icon,
  options,
  selected,
  onToggle,
}: {
  label: string;
  icon: React.ReactNode;
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 flex items-center gap-2 text-sm font-display font-bold tracking-tight text-foreground">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[hsl(199_89%_58%/0.14)] text-[hsl(199_89%_58%)]">
          {icon}
        </span>
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(opt)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(199_89%_58%)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                active
                  ? "border-[hsl(199_89%_58%/0.55)] bg-[hsl(199_89%_58%/0.16)] text-[hsl(199_89%_58%)] shadow-glow-sm"
                  : "border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] text-muted-foreground hover:-translate-y-px hover:bg-[hsl(0_0%_100%/0.06)] hover:text-foreground",
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function BuddyMatchCard() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [markets, setMarkets] = useState<string[]>([]);
  const [approaches, setApproaches] = useState<string[]>([]);
  const [times, setTimes] = useState<string[]>([]);

  const closeModal = useCallback(() => setOpen(false), []);

  // Öffnen: gespeicherte Auswahl vorbelegen, Formular (statt Erfolg) zeigen.
  const openModal = useCallback(() => {
    const stored = loadCriteria();
    setMarkets(stored?.markets ?? []);
    setApproaches(stored?.approaches ?? []);
    setTimes(stored?.times ?? []);
    setSaved(false);
    setOpen(true);
  }, []);

  // Escape-Taste + Body-Scroll-Lock, solange das Modal offen ist.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, closeModal]);

  const hasSelection =
    markets.length > 0 || approaches.length > 0 || times.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: BuddyCriteria = { markets, approaches, times };
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {
        /* localStorage nicht verfügbar – Auswahl bleibt zumindest in der Session */
      }
    }
    setSaved(true);
  };

  return (
    <>
      {/* ---- Prominente Buddy-Karte ---- */}
      <div className="glass relative overflow-hidden rounded-2xl border border-[hsl(199_89%_58%/0.28)] bg-[hsl(199_89%_58%/0.05)] p-5 shadow-glow-sm">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[hsl(199_89%_58%/0.12)] blur-3xl"
        />
        <div className="relative flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[hsl(199_89%_58%/0.15)] text-[hsl(199_89%_58%)]">
            <Users className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="eyebrow text-[hsl(199_89%_58%)]">Community</p>
            <h3 className="mt-1 font-display text-lg font-extrabold tracking-tight text-foreground">
              Buddy-Gruppe – finde Trading-Partner auf Augenhöhe
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {buddyNote}
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 rounded-xl bg-[hsl(199_89%_58%)] px-4 py-2 text-sm font-bold text-[hsl(0_0%_6%)] shadow-glow-sm transition-all hover:-translate-y-px hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(199_89%_58%)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                <Users className="h-4 w-4" /> Buddy-Match starten
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---- Folgeseite: Modal mit Kriterien-Formular ---- */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Overlay */}
                <button
                  type="button"
                  aria-label="Schließen"
                  onClick={closeModal}
                  className="absolute inset-0 cursor-default bg-[hsl(0_0%_0%/0.72)] backdrop-blur-sm"
                />

                {/* Glass-Karte */}
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="buddy-modal-title"
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 12 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-strong relative z-10 max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[hsl(199_89%_58%/0.14)] blur-3xl"
                  />
                  <div className="relative p-5 sm:p-7">
                    {/* Kopf */}
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[hsl(199_89%_58%/0.15)] text-[hsl(199_89%_58%)]">
                        <Users className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="eyebrow text-[hsl(199_89%_58%)]">
                          Buddy-Match
                        </p>
                        <h2
                          id="buddy-modal-title"
                          className="mt-1 font-display text-xl font-extrabold leading-tight tracking-tight text-foreground"
                        >
                          Deine Kriterien
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Schließen"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[hsl(var(--glass-border))] text-muted-foreground transition hover:bg-[hsl(0_0%_100%/0.04)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(199_89%_58%)]"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {saved ? (
                        /* ---- Erfolgs-Zustand ---- */
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.22 }}
                          className="mt-6 rounded-2xl border border-success/25 bg-success/5 p-5 shadow-glow-success"
                        >
                          <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                              <Check className="h-5 w-5" />
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-display text-base font-extrabold tracking-tight text-foreground">
                                Kriterien gespeichert
                              </h3>
                              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                Deine Kriterien sind gespeichert – wir matchen
                                dich automatisch, sobald passende Trader
                                verfügbar sind.
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setSaved(false)}
                              className="inline-flex items-center gap-2 rounded-xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-4 py-2 text-sm font-bold text-foreground transition hover:bg-[hsl(0_0%_100%/0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(199_89%_58%)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                            >
                              Auswahl anpassen
                            </button>
                            <button
                              type="button"
                              onClick={closeModal}
                              className="inline-flex items-center gap-2 rounded-xl bg-success px-4 py-2 text-sm font-bold text-success-foreground shadow-glow-success transition hover:-translate-y-px hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                            >
                              <Check className="h-4 w-4" /> Fertig
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        /* ---- Formular ---- */
                        <motion.form
                          key="form"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.22 }}
                          onSubmit={handleSubmit}
                        >
                          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            Wähle aus, was zu dir passt – Mehrfachauswahl ist
                            möglich. So finden wir Trading-Partner, die wirklich
                            zu deinem Stil passen.
                          </p>

                          <div className="mt-6 space-y-6">
                            <ChipGroup
                              label="Markt"
                              icon={<LineChart className="h-3.5 w-3.5" />}
                              options={MARKETS}
                              selected={markets}
                              onToggle={(v) =>
                                setMarkets((p) => toggleValue(p, v))
                              }
                            />
                            <ChipGroup
                              label="Ansatz"
                              icon={<Compass className="h-3.5 w-3.5" />}
                              options={APPROACHES}
                              selected={approaches}
                              onToggle={(v) =>
                                setApproaches((p) => toggleValue(p, v))
                              }
                            />
                            <ChipGroup
                              label="Handelszeit"
                              icon={<Clock className="h-3.5 w-3.5" />}
                              options={TIMES}
                              selected={times}
                              onToggle={(v) =>
                                setTimes((p) => toggleValue(p, v))
                              }
                            />
                          </div>

                          <div className="mt-7 flex flex-wrap items-center gap-3">
                            <button
                              type="submit"
                              disabled={!hasSelection}
                              className={cn(
                                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(199_89%_58%)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                                hasSelection
                                  ? "bg-[hsl(199_89%_58%)] text-[hsl(0_0%_6%)] shadow-glow-sm hover:-translate-y-px hover:brightness-110"
                                  : "cursor-not-allowed bg-[hsl(199_89%_58%/0.2)] text-[hsl(199_89%_58%/0.65)]",
                              )}
                            >
                              <Check className="h-4 w-4" /> Kriterien speichern &
                              matchen
                            </button>
                            {!hasSelection && (
                              <span className="text-xs text-muted-foreground">
                                Wähle mindestens ein Kriterium aus.
                              </span>
                            )}
                          </div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
