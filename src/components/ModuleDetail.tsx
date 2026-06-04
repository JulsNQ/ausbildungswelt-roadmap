"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Hammer,
  Layers,
  ListChecks,
  Lock,
  PlayCircle,
  Target,
  Timer,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Curriculum, ModuleNode, Track, UserProgress } from "@/types";

export interface ModuleDetailProps {
  node: ModuleNode | null;
  curriculum: Curriculum;
  progress: UserProgress;
  onClose: () => void;
  onJumpTo: (id: string) => void;
}

/** Liefert den Track (Welt) zu einer Node. */
function trackOf(
  curriculum: Curriculum,
  trackId: ModuleNode["track"],
): Track | undefined {
  return curriculum.tracks.find((t) => t.id === trackId);
}

/** Node-Lookup nach ID. */
function nodeById(curriculum: Curriculum, id: string): ModuleNode | undefined {
  return curriculum.nodes.find((n) => n.id === id);
}

/** Abschnitt mit Icon + Titel; rendert nichts, wenn `hidden`. */
function Section({
  icon: Icon,
  title,
  hidden,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  hidden?: boolean;
  children: React.ReactNode;
}) {
  if (hidden) return null;
  return (
    <section className="space-y-2">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold tracking-tight text-foreground">
          {title}
        </h3>
      </div>
      <div className="text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

/** Klickbarer Chip, der zu einem verlinkten Modul springt. */
function NodeChip({
  label,
  color,
  onClick,
}: {
  label: string;
  color?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-md border border-border bg-background-secondary px-2 py-1",
        "text-xs font-medium text-card-foreground transition-colors",
        "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      )}
    >
      {color ? (
        <span
          aria-hidden
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
        />
      ) : null}
      <span className="truncate">{label}</span>
    </button>
  );
}

export default function ModuleDetail({
  node,
  curriculum,
  progress,
  onClose,
  onJumpTo,
}: ModuleDetailProps) {
  const open = node != null;

  const track = node ? trackOf(curriculum, node.track) : undefined;
  const tierLabel =
    node?.tier === "mastermind" ? "Nur Mastermind" : "Für alle Wege";

  const isCompleted =
    node != null && progress.completedNodeIds.includes(node.id);
  const isCurrent = node != null && progress.currentNodeId === node.id;

  // Mastermind-Knoten ist für Orderflow-Mastery-Nutzer (tier !== 'mastermind') gesperrt.
  const isMastermindLocked =
    node != null &&
    node.tier === "mastermind" &&
    progress.tier !== "mastermind";

  const prereqNodes: ModuleNode[] = node?.prereqIds
    ? node.prereqIds
        .map((id) => nodeById(curriculum, id))
        .filter((n): n is ModuleNode => Boolean(n))
    : [];
  const unlockNodes: ModuleNode[] = node?.unlocks
    ? node.unlocks
        .map((id) => nodeById(curriculum, id))
        .filter((n): n is ModuleNode => Boolean(n))
    : [];

  // Modul-Zusammenhang (Knowledge-Graph) auf Wunsch entfernt.
  const hasGraph = false;

  return (
    <Sheet open={open} onOpenChange={(o) => (!o ? onClose() : undefined)} side="right">
      <SheetContent className="max-w-md">
        {node ? (
          <>
            <SheetHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {track ? (
                      <Badge
                        variant="outline"
                        className="border-transparent"
                        style={{
                          backgroundColor: `${track.color}1f`,
                          color: track.color,
                        }}
                      >
                        {track.name}
                      </Badge>
                    ) : null}
                    <Badge variant="secondary">{tierLabel}</Badge>
                    {node.comingSoon ? (
                      <Badge variant="destructive">In Produktion</Badge>
                    ) : null}
                    {isCompleted ? (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3" />
                        Abgeschlossen
                      </Badge>
                    ) : null}
                    {isCurrent && !isCompleted ? (
                      <Badge variant="default">Aktuell</Badge>
                    ) : null}
                  </div>
                  <SheetTitle>{node.label}</SheetTitle>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Schließen"
                  onClick={onClose}
                  className="-mr-2 -mt-1 shrink-0"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {(node.lessonCount != null ||
                node.durationLabel ||
                node.hasExam) && (
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground">
                  {node.lessonCount != null ? (
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" />
                      {node.lessonCount} Lektionen
                    </span>
                  ) : null}
                  {node.durationLabel ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {node.durationLabel}
                    </span>
                  ) : null}
                  {node.hasExam ? (
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Mit Prüfung
                    </span>
                  ) : null}
                </div>
              )}
            </SheetHeader>

            <ScrollArea className="flex-1">
              <div className="space-y-6 p-5">
                {isMastermindLocked ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3 rounded-lg border border-primary/40 bg-primary/10 p-3"
                  >
                    <div
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary"
                    >
                      <Lock className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-semibold tracking-tight text-foreground">
                        Nur mit Mastermind
                      </p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Dieses Modul ist Teil des{" "}
                        <span className="font-medium text-primary">
                          Mastermind-Pakets
                        </span>
                        . Mit Orderflow Mastery siehst du hier nur eine Vorschau —
                        schalte Mastermind frei, um vollen Zugang zu erhalten.
                      </p>
                    </div>
                  </motion.div>
                ) : null}

                {node.comingSoon && !node.purpose ? (
                  <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-muted-foreground">
                    Dieses Modul ist noch{" "}
                    <span className="font-medium" style={{ color: "hsl(var(--destructive))" }}>
                      in Produktion
                    </span>{" "}
                    und wird bald verfügbar sein.
                  </div>
                ) : null}

                <Section icon={Target} title="Wofür ist das Modul da?" hidden={!node.purpose}>
                  {node.purpose}
                </Section>

                <Section
                  icon={CheckCircle2}
                  title="Was kannst du danach?"
                  hidden={!node.outcome}
                >
                  {node.outcome}
                </Section>

                <Section
                  icon={PlayCircle}
                  title="Wie fängst du an?"
                  hidden={!node.howToStart && !node.prerequisites}
                >
                  {node.howToStart ? <p>{node.howToStart}</p> : null}
                  {node.prerequisites ? (
                    <p className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground/90">
                      <Hammer className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <span className="font-medium text-card-foreground">
                          Voraussetzung:{" "}
                        </span>
                        {node.prerequisites}
                      </span>
                    </p>
                  ) : null}
                </Section>

                <Section
                  icon={ListChecks}
                  title="Kernthemen"
                  hidden={!node.keyTopics || node.keyTopics.length === 0}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {node.keyTopics?.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center rounded-md border border-border bg-background-secondary px-2 py-1 text-xs font-medium text-card-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </Section>

                <Section
                  icon={PlayCircle}
                  title="Empfohlene Tutorials"
                  hidden={
                    !node.recommendedTutorials ||
                    node.recommendedTutorials.length === 0
                  }
                >
                  <ul className="space-y-1.5">
                    {node.recommendedTutorials?.map((tut) => (
                      <li key={tut} className="flex items-start gap-2">
                        <PlayCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{tut}</span>
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section icon={Timer} title="Timing" hidden={!node.timingNote}>
                  {node.timingNote}
                </Section>

                {/* Mini-Knowledge-Graph */}
                {hasGraph ? (
                  <section className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-primary" />
                      <h3 className="text-sm font-semibold tracking-tight text-foreground">
                        Modul-Zusammenhang
                      </h3>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-3 rounded-lg border border-border bg-background-secondary p-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-stretch sm:gap-2"
                    >
                      {/* Voraussetzung */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                          <ArrowLeft className="h-3 w-3" />
                          Voraussetzung
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {prereqNodes.length > 0 ? (
                            prereqNodes.map((p) => (
                              <NodeChip
                                key={p.id}
                                label={p.label}
                                color={trackOf(curriculum, p.track)?.color}
                                onClick={() => onJumpTo(p.id)}
                              />
                            ))
                          ) : (
                            <span className="text-xs text-muted-foreground/70">
                              Kein direkter Vorläufer
                            </span>
                          )}
                        </div>
                      </div>

                      {/* dieses Modul */}
                      <div className="flex items-center justify-center px-1">
                        <div
                          className="rounded-md border px-2 py-1 text-center text-xs font-semibold text-card-foreground"
                          style={{
                            borderColor: track ? `${track.color}66` : undefined,
                            backgroundColor: track
                              ? `${track.color}14`
                              : undefined,
                          }}
                        >
                          {node.label}
                        </div>
                      </div>

                      {/* Schaltet frei */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground sm:justify-end sm:text-right">
                          Schaltet frei
                          <ArrowRight className="h-3 w-3" />
                        </div>
                        <div className="flex flex-col gap-1.5 sm:items-end">
                          {unlockNodes.length > 0 ? (
                            unlockNodes.map((u) => (
                              <NodeChip
                                key={u.id}
                                label={u.label}
                                color={trackOf(curriculum, u.track)?.color}
                                onClick={() => onJumpTo(u.id)}
                              />
                            ))
                          ) : (
                            <span className="text-xs text-muted-foreground/70">
                              Endpunkt
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </section>
                ) : null}
              </div>
            </ScrollArea>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
