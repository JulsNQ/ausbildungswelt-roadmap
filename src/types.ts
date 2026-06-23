// Gemeinsamer Datenvertrag der Wege-Roadmap.
// Alle Komponenten importieren aus "@/types". NICHT ohne Absprache ändern.

export type TrackId =
  | "fundament"
  | "scalping"
  | "intraday"
  | "dominik"
  | "bias"
  | "finale"
  | "mastermind";

export type TrackKind = "shared" | "weg" | "overlay";

/** Tier: für alle, Mastermind, oder die höhere Stufe Excellence Mastermind. */
export type Tier = "beide" | "mastermind" | "excellence";

/** Roher Status, wie er ggf. vom Host kommt. Abgeleiteter Status siehe deriveStatus(). */
export type ModuleStatus = "done" | "active" | "available" | "locked" | "coming";

export interface Track {
  id: TrackId;
  name: string;
  sub?: string;
  /** Hex-Farbe der Linie (z. B. "#f6a823"). */
  color: string;
  kind: TrackKind;
  order: number;
  /** Kurz: für welchen Trader-Typ ist dieser Weg? (Entscheidungshilfe) */
  forWhom?: string;
  /** Kurz: warum/wofür diesen Weg wählen? */
  why?: string;
}

export interface ModuleNode {
  id: string;
  label: string;
  track: TrackId;
  /** Kapitel/Gruppe innerhalb der Welt (z. B. "Grundlagen-Analyse", "THE SECRET – Der Orderflow"). */
  group?: string;
  /** Reihenfolge innerhalb des Tracks. */
  order: number;
  tier: Tier;
  /** true = in Produktion / noch nicht verfügbar (rot). */
  comingSoon?: boolean;
  lessonCount?: number;
  durationLabel?: string;
  /** Wofür ist das Modul da? */
  purpose?: string;
  /** Was kann ich danach? */
  outcome?: string;
  /** Wie fange ich an? */
  howToStart?: string;
  prerequisites?: string;
  /** IDs der Voraussetzungs-Module (für Knowledge-Graph). */
  prereqIds?: string[];
  /** IDs der Module, die dieses freischaltet. */
  unlocks?: string[];
  keyTopics?: string[];
  recommendedTutorials?: string[];
  /** Wann anschauen / live vs. Aufzeichnung / Reihenfolge. */
  timingNote?: string;
  /** Ist eine Prüfung Teil des Moduls? */
  hasExam?: boolean;
}

export interface Curriculum {
  tracks: Track[];
  nodes: ModuleNode[];
  /** true = 4 Welten laufen in gemeinsame Finale (Diamant). false = unabhängig. */
  convergeFinale: boolean;
}

export interface WeltProgress {
  done: number;
  total: number;
}

export interface UserProgress {
  /** Aktuelle Station (orange Puls). */
  currentNodeId?: string;
  completedNodeIds: string[];
  tier: Tier;
  /** Gewählter Weg (TrackId einer "weg"-Linie), falls schon entschieden. */
  chosenWeg?: TrackId;
  /** Fortschritt je Welt für den Header. */
  weltProgress?: Partial<Record<TrackId, WeltProgress>>;
}

// ---- Knowledge-Base / FAQ ----
export interface GlossaryEntry {
  term: string;
  definition: string;
  related?: string[];
}

export interface FaqEntry {
  q: string;
  a: string;
  tags?: string[];
}

// ---- Support-Chat ----
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  /** Optional verlinkte Module (IDs) für Quick-Jump. */
  nodeRefs?: string[];
}
