"use client";

// Zusatz-Sektionen unter der Roadmap:
//  - OfmAccessCard: optionaler Orderflow-Mastery-Bereich mit WhatsApp (Zugänge/Orga).
//  - MastermindSection: parallele Live-Begleitung, gated nach Tier.

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Sparkles, Lock, ChevronDown, Radio, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { mastermindOffers, ofmAccess } from "@/data/phase-extras";
import type { Tier } from "@/types";

/** Optionaler OFM-Bereich: Zugänge & Organisation über WhatsApp. */
export function OfmAccessCard() {
  const isPlaceholder = ofmAccess.whatsappUrl.includes("REPLACE_MICH");
  return (
    <div className="rounded-2xl border border-success/30 bg-success/5 p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-extrabold text-foreground">{ofmAccess.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{ofmAccess.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={ofmAccess.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={isPlaceholder}
              onClick={(e) => { if (isPlaceholder) e.preventDefault(); }}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition",
                isPlaceholder
                  ? "cursor-not-allowed bg-success/20 text-success/70"
                  : "bg-success text-success-foreground hover:brightness-110",
              )}
            >
              <MessageCircle className="h-4 w-4" /> {ofmAccess.whatsappLabel}
            </a>
            {isPlaceholder && (
              <span className="text-xs text-muted-foreground">Link folgt – wird noch eingetragen.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mastermind – parallele Live-Begleitung. unlocked steuert das Gating. */
export function MastermindSection({ tier }: { tier: Tier }) {
  const unlocked = tier === "mastermind";
  const [open, setOpen] = useState(unlocked);
  // Beim Freischalten automatisch aufklappen.
  useEffect(() => { if (unlocked) setOpen(true); }, [unlocked]);

  return (
    <div className="rounded-2xl border-2 border-dashed p-5" style={{ borderColor: "hsl(330 80% 60% / 0.4)" }}>
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2.5 text-left">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "hsl(330 80% 60% / 0.15)", color: "hsl(330 80% 62%)" }}>
          <Sparkles className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-foreground">
            Mastermind
            <span className="text-xs font-normal text-muted-foreground">· parallele Live-Begleitung</span>
          </h3>
          <p className="text-xs text-muted-foreground">Läuft begleitend zu jeder Phase – live mit Kaan & Team.</p>
        </div>
        {!unlocked && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold" style={{ borderColor: "hsl(330 80% 62%)", color: "hsl(330 80% 62%)" }}>
            <Lock className="h-3 w-3" /> Mit Mastermind freischalten
          </span>
        )}
        <ChevronDown className={cn("ml-1 h-4 w-4 shrink-0 text-muted-foreground transition", open && "rotate-180")} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {mastermindOffers.map((m) => {
                const show = unlocked || m.forAll;
                return (
                  <div key={m.label} className={cn("rounded-xl border border-border bg-card p-3.5", !show && "opacity-70")}>
                    <div className="flex items-center gap-2">
                      <Radio className="h-3.5 w-3.5 shrink-0" style={{ color: "hsl(330 80% 62%)" }} />
                      <span className="text-sm font-bold text-foreground">{m.label}</span>
                      {m.forAll && (
                        <span className="rounded-full border border-success/40 bg-success/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-success">für alle</span>
                      )}
                      {m.comingSoon && (
                        <span className="ml-auto rounded-full border border-border px-1.5 py-0.5 text-[9px] font-bold uppercase text-muted-foreground">bald</span>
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
                      <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium" style={{ color: "hsl(330 80% 62%)" }}>
                        <Lock className="h-3 w-3" /> Details mit Mastermind-Zugang
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {!unlocked && (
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
