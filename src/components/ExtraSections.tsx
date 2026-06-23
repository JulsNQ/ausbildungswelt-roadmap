"use client";

// Zusatz-Sektionen unter der Roadmap:
//  - MastermindSection: parallele Live-Begleitung, gated nach Tier.

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Lock, ChevronDown, Radio, Clock, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { mastermindOffers, type MastermindOffer } from "@/data/phase-extras";
import type { Tier } from "@/types";

/** Angebots-Kacheln (Sonntags-Webinar, Live-Trading, 1:1 …) mit Akzent-Hue. */
function OfferGrid({ offers, hue, unlocked, lockLabel }: { offers: MastermindOffer[]; hue: number; unlocked: boolean; lockLabel: string }) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {offers.map((m) => {
        const show = unlocked || m.forAll;
        return (
          <div key={m.label} className={cn("rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-3.5 transition hover:-translate-y-0.5", !show && "opacity-70")}>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md" style={{ background: `hsl(${hue} 80% 60% / 0.12)`, color: `hsl(${hue} 80% 62%)` }}>
                <Radio className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-bold text-foreground">{m.label}</span>
              {m.forAll && (
                <span className="eyebrow rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-success">für alle</span>
              )}
              {m.comingSoon && (
                <span className="eyebrow ml-auto rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-muted-foreground">bald</span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{m.purpose}</p>
            {show ? (
              <div className="mt-2 space-y-1.5">
                <p className="text-xs leading-relaxed text-foreground">{m.outcome}</p>
                <div className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
                  <Clock className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> {m.timingNote}
                </div>
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium" style={{ color: `hsl(${hue} 80% 62%)` }}>
                <Lock className="h-3 w-3" /> Details mit {lockLabel}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Mastermind – parallele Live-Begleitung. unlocked steuert das Gating. */
export function MastermindSection({ tier }: { tier: Tier }) {
  // Mastermind schaltet die Live-Formate frei; Excellence ist die höhere Stufe und
  // schaltet zusätzlich die Excellence-Angebote (1:1-Mentoring mit Kian) frei.
  const isMastermind = tier === "mastermind" || tier === "excellence";
  const isExcellence = tier === "excellence";
  const liveOffers = mastermindOffers.filter((m) => !m.excellence);
  const excellenceOffers = mastermindOffers.filter((m) => m.excellence);
  // Immer aufgeklappt: Nicht-Member sehen sofort den (gesperrten) Preview der Formate.
  const [open, setOpen] = useState(true);
  useEffect(() => { if (isMastermind) setOpen(true); }, [isMastermind]);

  const lockBadge = { borderColor: "hsl(330 80% 62% / 0.5)", color: "hsl(330 80% 62%)", background: "hsl(330 80% 60% / 0.06)" };

  return (
    <div className="glass relative overflow-hidden rounded-2xl border border-dashed p-5" style={{ borderColor: "hsl(330 80% 60% / 0.4)" }}>
      <div aria-hidden className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full blur-3xl" style={{ background: "hsl(330 80% 60% / 0.12)" }} />
      <button onClick={() => setOpen((o) => !o)} className="relative w-full text-left">
        <div className="flex items-start gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "hsl(330 80% 60% / 0.15)", color: "hsl(330 80% 62%)" }}>
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-display text-lg font-extrabold leading-tight tracking-tight text-foreground">
              Mastermind
              <span className="text-xs font-normal text-muted-foreground">· parallele Live-Begleitung</span>
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">Läuft begleitend zu jeder Phase – live mit Kaan & Team.</p>
          </div>
          {/* Desktop: Freischalten-Badge inline rechts. Auf dem Handy ist sie zu breit
              und wandert unter den Titel (eigene Zeile unten) → kein Überlappen mehr. */}
          {!isMastermind && (
            <span className="eyebrow hidden shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 sm:inline-flex" style={lockBadge}>
              <Lock className="h-3 w-3" /> Mit Mastermind freischalten
            </span>
          )}
          <ChevronDown className={cn("ml-1 mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition", open && "rotate-180")} />
        </div>
        {/* Mobile: Freischalten-Badge als eigene, volle Zeile. */}
        {!isMastermind && (
          <span className="eyebrow mt-3 flex w-full items-center justify-center gap-1 rounded-full border px-2.5 py-1.5 sm:hidden" style={lockBadge}>
            <Lock className="h-3 w-3" /> Mit Mastermind freischalten
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-4">
              <OfferGrid offers={liveOffers} hue={330} unlocked={isMastermind} lockLabel="Mastermind-Zugang" />

              {excellenceOffers.length > 0 && (
                <div className="mt-5 border-t border-[hsl(var(--hairline))] pt-4">
                  <div className="mb-3 flex flex-wrap items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "hsl(40 90% 55% / 0.15)", color: "hsl(40 95% 62%)" }}>
                      <Crown className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-display text-base font-extrabold tracking-tight text-foreground">Excellence Mastermind</h4>
                      <p className="text-xs text-muted-foreground">Die höchste Stufe – noch eine Schippe über Mastermind.</p>
                    </div>
                    {!isExcellence && (
                      <span className="eyebrow ml-auto inline-flex max-w-full items-start gap-1 rounded-full border px-2.5 py-1" style={{ borderColor: "hsl(40 95% 62% / 0.5)", color: "hsl(40 95% 62%)", background: "hsl(40 90% 55% / 0.06)" }}>
                        <Lock className="mt-px h-3 w-3 shrink-0" /> Nur mit Excellence Mastermind
                      </span>
                    )}
                  </div>
                  <OfferGrid offers={excellenceOffers} hue={40} unlocked={isExcellence} lockLabel="Excellence Mastermind Zugang" />
                </div>
              )}
            </div>
            {!isMastermind && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Du bist im <b className="text-foreground">Orderflow Mastery</b>-Zugang. Mit Mastermind kommen diese Live-Formate dazu.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
