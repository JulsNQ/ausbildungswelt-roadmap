// Layout-Engine der Wege-Roadmap (DIAMANT-Form, kapitel-gruppiert).
//
// Geometrie:
//   ┌──────────── FUNDAMENT (oben, zentrierte Spalte aus Kapiteln) ───────────┐
//                          ▼  Hub "WÄHLE DEINEN WEG"
//        scalping   intraday   dominik   bias   (4 vertikale Welt-Spalten)
//                          ▼
//   └──────────── FINALE (unten, zentrierte Spalte, nur wenn convergeFinale) ─┘
//
//   MASTERMIND läuft als vertikale Overlay-Schiene ganz rechts (parallel).
//
// Jede Lane (Track-Spalte) ist vertikal nach KAPITEL (`group`) gegliedert.
// Jedes Kapitel hat einen Header und ist entweder:
//   - EINGEKLAPPT  → eine zusammengefasste Sammel-Station (collapsedHeight).
//   - AUFGEKLAPPT  → Header + alle Modul-Stationen darunter (module*rowH).
//
// `computeLayout(curriculum, progress, expandedGroups)` berechnet daraus reine
// Daten (Positionen + Pfade) — kein React. Die View rendert daraus SVG.
// Alle Koordinaten in einem virtuellen SVG-Userspace.

import type {
  Curriculum,
  ModuleNode,
  TrackId,
  UserProgress,
} from "@/types";

// ---------------------------------------------------------------------------
// Konstanten (virtueller SVG-Userspace)
// ---------------------------------------------------------------------------
export const LAYOUT = {
  /** Radius einer Stations-Scheibe. */
  nodeRadius: 14,
  /** Horizontaler Abstand zwischen den 4 Welt-Spalten. */
  weltColGap: 300,
  /** Zeilenhöhe einer Modul-Station innerhalb eines aufgeklappten Kapitels. */
  rowH: 64,
  /** Höhe einer eingeklappten Kapitel-Sammelstation. */
  collapsedHeight: 70,
  /** Höhe des Kapitel-Headers (Pill). */
  groupHeaderHeight: 34,
  /** Vertikaler Abstand zwischen zwei Kapiteln derselben Lane. */
  groupGap: 26,
  /** Breite einer Kapitel-Karte/Spalte. */
  laneWidth: 230,
  /** Außenränder. */
  padX: 140,
  padTop: 80,
  padBottom: 90,
  /** Y des Fundament-Bandes (Beginn der ersten Fundament-Kapitel). */
  fundamentY: 96,
  /** Y des Hubs "WÄHLE DEINEN WEG" — wird dynamisch nachgezogen. */
  hubGap: 70,
  /** Vertikaler Abstand Hub ↔ erste Welt-Kapitel. */
  weltGapTop: 70,
  /** Vertikaler Abstand tiefste Welt ↔ Finale. */
  finaleGap: 90,
  /** Abstand Welt-Spalten ↔ Mastermind-Schiene. */
  mastermindGap: 200,
} as const;

// ---------------------------------------------------------------------------
// Typen
// ---------------------------------------------------------------------------
export type LayoutStatus =
  | "done"
  | "active"
  | "available"
  | "locked"
  | "coming";

export interface PositionedNode {
  node: ModuleNode;
  x: number;
  y: number;
  /** Hex-Farbe des Tracks (für Linie/Fill). */
  color: string;
  status: LayoutStatus;
  /** Kapitel-Key (track::group), zu dem dieses Modul gehört. */
  groupKey: string;
}

/** Aggregierter Status eines (eingeklappten) Kapitels für die Optik. */
export type GroupStatus = "done" | "active" | "available" | "locked" | "coming";

export interface PositionedGroup {
  /** Eindeutiger Key: `${track}::${group}`. */
  key: string;
  track: TrackId;
  /** Kapitelname (kann leer/"Weiteres" sein). */
  group: string;
  color: string;
  /** Mittelpunkt-X der Lane. */
  x: number;
  /** Y des Kapitel-Headers (Oberkante). */
  headerY: number;
  /** Breite der Lane/Karte. */
  width: number;
  /** Gesamthöhe des Kapitels (Header + Inhalt). */
  height: number;
  expanded: boolean;
  /** Anzahl Module im Kapitel. */
  moduleCount: number;
  /** Aggregierter Status für die eingeklappte Optik. */
  status: GroupStatus;
  /** Y der eingeklappten Sammel-Station (nur wenn !expanded). */
  collapsedY: number;
  /** Module dieses Kapitels (geordnet). */
  nodeIds: string[];
}

export interface TrackLabel {
  id: TrackId;
  name: string;
  sub?: string;
  color: string;
  x: number;
  y: number;
  /** Textanker für die Beschriftung. */
  anchor: "start" | "middle" | "end";
}

export type EdgeKind = "line" | "bezier";

export interface LayoutEdge {
  id: string;
  fromId: string;
  toId: string;
  /** TrackId zur Farb-/Hover-Zuordnung. */
  track: TrackId;
  color: string;
  kind: EdgeKind;
  /** Fertiges SVG-Path-d. */
  d: string;
  /** true, wenn der Pfad "fließt" (abgeschlossener/aktiver Verlauf). */
  flowing: boolean;
}

export interface HubMarker {
  x: number;
  y: number;
  label: string;
}

export interface RoadmapLayout {
  nodes: PositionedNode[];
  groups: PositionedGroup[];
  edges: LayoutEdge[];
  trackLabels: TrackLabel[];
  hub: HubMarker;
  width: number;
  height: number;
}

// ---------------------------------------------------------------------------
// Status-Ableitung
// ---------------------------------------------------------------------------

/**
 * Leitet den darstellbaren Status eines Moduls aus dem Fortschritt ab.
 *  - "coming":    comingSoon-Modul (rot gestrichelt), unabhängig vom Rest.
 *  - "done":      in completedNodeIds.
 *  - "active":    currentNodeId.
 *  - "available": alle prereqIds abgeschlossen (oder keine) → startbar.
 *  - "locked":    mind. eine Voraussetzung fehlt.
 *
 * Mastermind-Tier-Module sind für Nutzer ohne Mastermind-Tier "locked".
 */
export function deriveStatus(
  node: ModuleNode,
  progress: UserProgress,
): LayoutStatus {
  if (node.comingSoon) return "coming";

  const done = new Set(progress.completedNodeIds);
  if (done.has(node.id)) return "done";
  if (progress.currentNodeId === node.id) return "active";

  // Mastermind-Module nur freigeschaltet, wenn der Nutzer Mastermind-Tier hat.
  if (node.tier === "mastermind" && progress.tier !== "mastermind") {
    return "locked";
  }

  const prereqs = node.prereqIds ?? [];
  const allMet = prereqs.every((id) => done.has(id));
  return allMet ? "available" : "locked";
}

/** Aggregiert die Status der Module eines Kapitels zu einem Kapitel-Status. */
function aggregateGroupStatus(statuses: LayoutStatus[]): GroupStatus {
  if (statuses.length === 0) return "locked";
  if (statuses.some((s) => s === "active")) return "active";
  if (statuses.every((s) => s === "done")) return "done";
  if (statuses.every((s) => s === "coming")) return "coming";
  if (statuses.some((s) => s === "done" || s === "available" || s === "active"))
    return "available";
  return "locked";
}

// ---------------------------------------------------------------------------
// Gruppierung
// ---------------------------------------------------------------------------

/** Schlüssel eines Kapitels innerhalb einer Lane. */
export function groupKeyOf(track: TrackId, group: string | undefined): string {
  return `${track}::${group ?? ""}`;
}

interface GroupBucket {
  key: string;
  track: TrackId;
  group: string;
  nodes: ModuleNode[];
}

/**
 * Gruppiert die Module eines Tracks nach `group`, in Vorkommens-/order-
 * Reihenfolge. Die Reihenfolge der Kapitel ergibt sich aus dem niedrigsten
 * order-Wert je Kapitel.
 */
function groupNodes(nodes: ModuleNode[]): GroupBucket[] {
  const sorted = [...nodes].sort((a, b) => a.order - b.order);
  const order: string[] = [];
  const map = new Map<string, GroupBucket>();
  for (const n of sorted) {
    const groupName = n.group ?? "Weiteres";
    const key = groupKeyOf(n.track, n.group);
    let bucket = map.get(key);
    if (!bucket) {
      bucket = { key, track: n.track, group: groupName, nodes: [] };
      map.set(key, bucket);
      order.push(key);
    }
    bucket.nodes.push(n);
  }
  return order.map((k) => map.get(k)!);
}

// ---------------------------------------------------------------------------
// Hilfen
// ---------------------------------------------------------------------------
function trackColor(curriculum: Curriculum, track: TrackId): string {
  return curriculum.tracks.find((t) => t.id === track)?.color ?? "#94a3b8";
}

/** Vertikale Bezier zwischen zwei Punkten (S-Kurve auf der Y-Achse). */
function vBezier(x1: number, y1: number, x2: number, y2: number): string {
  const dy = (y2 - y1) * 0.5;
  return `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
}

/** Horizontale/diagonale Bezier (Welt → Finale-Sammler). */
function convergeBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): string {
  const dy = (y2 - y1) * 0.55;
  return `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
}

/** Gerade Linie zwischen zwei Punkten. */
function straight(x1: number, y1: number, x2: number, y2: number): string {
  return `M ${x1} ${y1} L ${x2} ${y2}`;
}

// Welt-Reihenfolge (links → rechts) für die 4 Spalten.
const WELT_ORDER: TrackId[] = ["scalping", "intraday", "dominik", "bias"];

// ---------------------------------------------------------------------------
// Lane-Berechnung
// ---------------------------------------------------------------------------

interface LaneResult {
  groups: PositionedGroup[];
  nodes: PositionedNode[];
  /** Y des Eingangs (Oberkante der ersten Station/Sammelstation). */
  topAnchorY: number;
  /** Y des Ausgangs (Unterkante der letzten Station/Sammelstation). */
  bottomAnchorY: number;
  /** ID der ersten sichtbaren Andock-Einheit (Knoten-ID oder Gruppen-Key). */
  firstAnchorId: string | null;
  /** ID der letzten sichtbaren Andock-Einheit. */
  lastAnchorId: string | null;
  /** Unterkante der Lane insgesamt. */
  bottomY: number;
}

/**
 * Layoutet eine einzelne Lane (vertikale Track-Spalte) ab `startY` an X = `x`.
 * Schreibt PositionedGroup + PositionedNode in die übergebenen Arrays.
 */
function layoutLane(
  curriculum: Curriculum,
  progress: UserProgress,
  trackNodes: ModuleNode[],
  track: TrackId,
  x: number,
  startY: number,
  expandedGroups: Set<string>,
  outGroups: PositionedGroup[],
  outNodes: PositionedNode[],
): LaneResult {
  const color = trackColor(curriculum, track);
  const buckets = groupNodes(trackNodes);

  let cursorY = startY;
  let firstAnchorId: string | null = null;
  let lastAnchorId: string | null = null;
  let topAnchorY = startY;
  let bottomAnchorY = startY;

  buckets.forEach((bucket, gi) => {
    const expanded = expandedGroups.has(bucket.key);
    const headerY = cursorY;
    const contentTop = headerY + LAYOUT.groupHeaderHeight;

    const statuses = bucket.nodes.map((n) => deriveStatus(n, progress));
    const groupStatus = aggregateGroupStatus(statuses);

    let height: number;
    let collapsedY = 0;
    const nodeIds: string[] = bucket.nodes.map((n) => n.id);

    if (expanded) {
      // Module vertikal stapeln.
      bucket.nodes.forEach((n, i) => {
        const y = contentTop + LAYOUT.rowH / 2 + i * LAYOUT.rowH;
        outNodes.push({
          node: n,
          x,
          y,
          color,
          status: statuses[i],
          groupKey: bucket.key,
        });
      });
      height = LAYOUT.groupHeaderHeight + bucket.nodes.length * LAYOUT.rowH;

      // Andockpunkte: erste/letzte Modul-Station.
      const firstY = contentTop + LAYOUT.rowH / 2;
      const lastY =
        contentTop + LAYOUT.rowH / 2 + (bucket.nodes.length - 1) * LAYOUT.rowH;
      if (gi === 0) {
        firstAnchorId = bucket.nodes[0].id;
        topAnchorY = firstY - LAYOUT.nodeRadius;
      }
      lastAnchorId = bucket.nodes[bucket.nodes.length - 1].id;
      bottomAnchorY = lastY + LAYOUT.nodeRadius;
    } else {
      // Zusammengefasste Sammel-Station.
      collapsedY = contentTop + LAYOUT.collapsedHeight / 2;
      height = LAYOUT.groupHeaderHeight + LAYOUT.collapsedHeight;

      if (gi === 0) {
        firstAnchorId = bucket.key;
        topAnchorY = headerY;
      }
      lastAnchorId = bucket.key;
      bottomAnchorY = contentTop + LAYOUT.collapsedHeight;
    }

    outGroups.push({
      key: bucket.key,
      track,
      group: bucket.group,
      color,
      x,
      headerY,
      width: LAYOUT.laneWidth,
      height,
      expanded,
      moduleCount: bucket.nodes.length,
      status: groupStatus,
      collapsedY,
      nodeIds,
    });

    cursorY = headerY + height + LAYOUT.groupGap;
  });

  return {
    groups: outGroups.filter((g) => g.track === track),
    nodes: outNodes.filter((n) => n.node.track === track),
    topAnchorY,
    bottomAnchorY,
    firstAnchorId,
    lastAnchorId,
    bottomY: cursorY - LAYOUT.groupGap,
  };
}

// ---------------------------------------------------------------------------
// Haupt-Layout
// ---------------------------------------------------------------------------
export function computeLayout(
  curriculum: Curriculum,
  progress: UserProgress,
  expandedGroups: Set<string> = new Set(),
): RoadmapLayout {
  const { nodes: allNodes } = curriculum;
  const doneSet = new Set(progress.completedNodeIds);

  const groupsOut: PositionedGroup[] = [];
  const nodesOut: PositionedNode[] = [];

  // ---- Geometrie der Achsen ----
  const weltCount = WELT_ORDER.length;
  const weltSpan = (weltCount - 1) * LAYOUT.weltColGap;
  const centerX = LAYOUT.padX + weltSpan / 2;

  const weltX: Record<string, number> = {};
  const weltStartX = centerX - weltSpan / 2;
  WELT_ORDER.forEach((tid, i) => {
    weltX[tid] = weltStartX + i * LAYOUT.weltColGap;
  });

  // -------------------------------------------------------------------------
  // FUNDAMENT (zentrierte Lane oben)
  // -------------------------------------------------------------------------
  const fundamentNodes = allNodes.filter((n) => n.track === "fundament");
  const fundamentLane = layoutLane(
    curriculum,
    progress,
    fundamentNodes,
    "fundament",
    centerX,
    LAYOUT.fundamentY,
    expandedGroups,
    groupsOut,
    nodesOut,
  );

  // -------------------------------------------------------------------------
  // HUB "WÄHLE DEINEN WEG"
  // -------------------------------------------------------------------------
  const hubY = fundamentLane.bottomY + LAYOUT.hubGap;
  const hub: HubMarker = {
    x: centerX,
    y: hubY,
    label: "WÄHLE DEINEN WEG",
  };

  // -------------------------------------------------------------------------
  // WELT-Spalten
  // -------------------------------------------------------------------------
  const weltStartY = hubY + LAYOUT.weltGapTop;
  const weltLanes: Record<string, LaneResult> = {};
  let maxWeltBottomY = weltStartY;
  for (const tid of WELT_ORDER) {
    const welt = allNodes.filter((n) => n.track === tid);
    const lane = layoutLane(
      curriculum,
      progress,
      welt,
      tid,
      weltX[tid],
      weltStartY,
      expandedGroups,
      groupsOut,
      nodesOut,
    );
    weltLanes[tid] = lane;
    if (lane.bottomY > maxWeltBottomY) maxWeltBottomY = lane.bottomY;
  }

  // -------------------------------------------------------------------------
  // FINALE (zentrierte Lane unten — nur bei convergeFinale)
  // -------------------------------------------------------------------------
  const finaleNodes = allNodes.filter((n) => n.track === "finale");
  const finaleStartY = maxWeltBottomY + LAYOUT.finaleGap;
  let finaleLane: LaneResult | null = null;
  if (curriculum.convergeFinale && finaleNodes.length > 0) {
    finaleLane = layoutLane(
      curriculum,
      progress,
      finaleNodes,
      "finale",
      centerX,
      finaleStartY,
      expandedGroups,
      groupsOut,
      nodesOut,
    );
  }

  // -------------------------------------------------------------------------
  // MASTERMIND (Overlay-Schiene rechts)
  // -------------------------------------------------------------------------
  const mastermindNodes = allNodes.filter((n) => n.track === "mastermind");
  const rightWeltX = weltX[WELT_ORDER[weltCount - 1]];
  const mastermindX = rightWeltX + LAYOUT.mastermindGap;
  let mastermindLane: LaneResult | null = null;
  if (mastermindNodes.length > 0) {
    mastermindLane = layoutLane(
      curriculum,
      progress,
      mastermindNodes,
      "mastermind",
      mastermindX,
      weltStartY,
      expandedGroups,
      groupsOut,
      nodesOut,
    );
  }

  // -------------------------------------------------------------------------
  // Kanten
  // -------------------------------------------------------------------------
  const edges: LayoutEdge[] = [];
  const posById = new Map(nodesOut.map((p) => [p.node.id, p]));
  const groupByKey = new Map(groupsOut.map((g) => [g.key, g]));

  /** X/Y eines Andock-Punktes (Knoten-ID oder Gruppen-Key) am oberen Rand. */
  const anchorTop = (id: string | null): { x: number; y: number } | null => {
    if (!id) return null;
    const n = posById.get(id);
    if (n) return { x: n.x, y: n.y - LAYOUT.nodeRadius };
    const g = groupByKey.get(id);
    if (g) return { x: g.x, y: g.headerY };
    return null;
  };
  /** X/Y eines Andock-Punktes am unteren Rand. */
  const anchorBottom = (id: string | null): { x: number; y: number } | null => {
    if (!id) return null;
    const n = posById.get(id);
    if (n) return { x: n.x, y: n.y + LAYOUT.nodeRadius };
    const g = groupByKey.get(id);
    if (g) return { x: g.x, y: g.collapsedY + LAYOUT.collapsedHeight / 2 };
    return null;
  };

  const nodeFlowing = (id: string): boolean => {
    if (doneSet.has(id)) return true;
    return progress.currentNodeId === id;
  };

  // Intra-Lane-Ketten (Kapitel-zu-Kapitel + Modul-zu-Modul innerhalb Kapitel).
  const buildLaneChain = (track: TrackId) => {
    const buckets = groupNodes(allNodes.filter((n) => n.track === track));
    let prevBottomId: string | null = null;
    let prevWasDone = false;

    for (const bucket of buckets) {
      const pg = groupByKey.get(bucket.key)!;
      if (pg.expanded) {
        // Andocken: vorheriges Ende → erstes Modul.
        if (prevBottomId) {
          const a = anchorBottom(prevBottomId);
          const b = anchorTop(bucket.nodes[0].id);
          if (a && b) {
            edges.push({
              id: `${prevBottomId}__${bucket.nodes[0].id}`,
              fromId: prevBottomId,
              toId: bucket.nodes[0].id,
              track,
              color: pg.color,
              kind: "line",
              d: straight(a.x, a.y, b.x, b.y),
              flowing: prevWasDone && nodeFlowing(bucket.nodes[0].id),
            });
          }
        }
        // Module-Kette.
        for (let i = 0; i < bucket.nodes.length - 1; i++) {
          const a = anchorBottom(bucket.nodes[i].id);
          const b = anchorTop(bucket.nodes[i + 1].id);
          if (a && b) {
            edges.push({
              id: `${bucket.nodes[i].id}__${bucket.nodes[i + 1].id}`,
              fromId: bucket.nodes[i].id,
              toId: bucket.nodes[i + 1].id,
              track,
              color: pg.color,
              kind: "line",
              d: straight(a.x, a.y, b.x, b.y),
              flowing:
                nodeFlowing(bucket.nodes[i].id) &&
                nodeFlowing(bucket.nodes[i + 1].id),
            });
          }
        }
        prevBottomId = bucket.nodes[bucket.nodes.length - 1].id;
        prevWasDone = doneSet.has(prevBottomId);
      } else {
        // Eingeklappt: vorheriges Ende → Sammelstation.
        if (prevBottomId) {
          const a = anchorBottom(prevBottomId);
          const b = anchorTop(bucket.key);
          if (a && b) {
            edges.push({
              id: `${prevBottomId}__${bucket.key}`,
              fromId: prevBottomId,
              toId: bucket.key,
              track,
              color: pg.color,
              kind: "line",
              d: straight(a.x, a.y, b.x, b.y),
              flowing: prevWasDone && pg.status === "done",
            });
          }
        }
        prevBottomId = bucket.key;
        prevWasDone = pg.status === "done";
      }
    }
  };

  buildLaneChain("fundament");
  for (const tid of WELT_ORDER) buildLaneChain(tid);
  if (curriculum.convergeFinale && finaleLane) buildLaneChain("finale");
  if (mastermindLane) buildLaneChain("mastermind");

  // Fundament → Hub.
  {
    const a = anchorBottom(fundamentLane.lastAnchorId);
    if (a) {
      edges.push({
        id: `fundament__hub`,
        fromId: fundamentLane.lastAnchorId ?? "fundament",
        toId: "hub",
        track: "fundament",
        color: trackColor(curriculum, "fundament"),
        kind: "bezier",
        d: vBezier(a.x, a.y, hub.x, hub.y - 20),
        flowing: true,
      });
    }
  }

  // Hub → erste Einheit jeder Welt.
  for (const tid of WELT_ORDER) {
    const lane = weltLanes[tid];
    const b = anchorTop(lane.firstAnchorId);
    if (!b) continue;
    edges.push({
      id: `hub__${tid}`,
      fromId: "hub",
      toId: lane.firstAnchorId ?? tid,
      track: tid,
      color: trackColor(curriculum, tid),
      kind: "bezier",
      d: vBezier(hub.x, hub.y + 20, b.x, b.y),
      flowing:
        progress.chosenWeg === tid ||
        (lane.firstAnchorId ? doneSet.has(lane.firstAnchorId) : false),
    });
  }

  // Welt-Konvergenz → Finale (nur bei convergeFinale).
  if (curriculum.convergeFinale && finaleLane) {
    const fTop = anchorTop(finaleLane.firstAnchorId);
    if (fTop) {
      for (const tid of WELT_ORDER) {
        const lane = weltLanes[tid];
        const a = anchorBottom(lane.lastAnchorId);
        if (!a) continue;
        edges.push({
          id: `${tid}__finale`,
          fromId: lane.lastAnchorId ?? tid,
          toId: finaleLane.firstAnchorId ?? "finale",
          track: tid,
          color: trackColor(curriculum, tid),
          kind: "bezier",
          d: convergeBezier(a.x, a.y, fTop.x, fTop.y),
          flowing: false,
        });
      }
    }
  }

  // -------------------------------------------------------------------------
  // Track-Labels
  // -------------------------------------------------------------------------
  const trackLabels: TrackLabel[] = [];

  const fundamentTrack = curriculum.tracks.find((t) => t.id === "fundament");
  if (fundamentTrack && fundamentNodes.length > 0) {
    trackLabels.push({
      id: "fundament",
      name: fundamentTrack.name,
      sub: fundamentTrack.sub,
      color: fundamentTrack.color,
      x: centerX,
      y: LAYOUT.fundamentY - 30,
      anchor: "middle",
    });
  }

  for (const tid of WELT_ORDER) {
    const t = curriculum.tracks.find((tr) => tr.id === tid);
    if (!t) continue;
    trackLabels.push({
      id: tid,
      name: t.name,
      sub: t.sub,
      color: t.color,
      x: weltX[tid],
      y: weltStartY - 40,
      anchor: "middle",
    });
  }

  if (curriculum.convergeFinale && finaleLane && finaleNodes.length > 0) {
    const t = curriculum.tracks.find((tr) => tr.id === "finale");
    if (t) {
      trackLabels.push({
        id: "finale",
        name: t.name,
        sub: t.sub,
        color: t.color,
        x: centerX,
        y: finaleStartY - 30,
        anchor: "middle",
      });
    }
  }

  const mmTrack = curriculum.tracks.find((t) => t.id === "mastermind");
  if (mmTrack && mastermindLane && mastermindNodes.length > 0) {
    trackLabels.push({
      id: "mastermind",
      name: mmTrack.name,
      sub: mmTrack.sub,
      color: mmTrack.color,
      x: mastermindX,
      y: weltStartY - 40,
      anchor: "middle",
    });
  }

  // -------------------------------------------------------------------------
  // Gesamtmaße
  // -------------------------------------------------------------------------
  const allBottoms = [
    fundamentLane.bottomY,
    maxWeltBottomY,
    finaleLane ? finaleLane.bottomY : 0,
    mastermindLane ? mastermindLane.bottomY : 0,
  ];
  const maxY = Math.max(...allBottoms);

  const halfLane = LAYOUT.laneWidth / 2;
  const minX = Math.min(centerX - halfLane, weltStartX - halfLane);
  const maxX = mastermindLane
    ? mastermindX + halfLane
    : rightWeltX + halfLane;

  const width = maxX - Math.min(0, minX) + LAYOUT.padX;
  const height = maxY + LAYOUT.padBottom;

  return {
    nodes: nodesOut,
    groups: groupsOut,
    edges,
    trackLabels,
    hub,
    width,
    height,
  };
}
