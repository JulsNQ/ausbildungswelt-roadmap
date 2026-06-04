import type { Curriculum, ModuleNode, UserProgress, TrackId } from "@/types";

export type Status = "done" | "active" | "available" | "locked" | "coming";

export function deriveStatus(node: ModuleNode, progress: UserProgress): Status {
  if (node.comingSoon) return "coming";
  if (progress.completedNodeIds.includes(node.id)) return "done";
  if (progress.currentNodeId === node.id) return "active";
  if (node.track === "mastermind") return "available";
  const prereqs = node.prereqIds ?? [];
  const ok = prereqs.every((id) => progress.completedNodeIds.includes(id));
  return ok ? "available" : "locked";
}

/**
 * Tier-Sperre: Ein Knoten mit tier === "mastermind" (Track "mastermind")
 * ist nur mit voll freigeschaltetem Mastermind-Paket zugänglich.
 * Orderflow-Mastery-Nutzer (progress.tier === "beide") sehen ihn gesperrt.
 */
export function isLockedByTier(node: ModuleNode, progress: UserProgress): boolean {
  return node.tier === "mastermind" && progress.tier !== "mastermind";
}

export const STATUS_LABEL: Record<Status, string> = {
  done: "Abgeschlossen",
  active: "Aktuell",
  available: "Verfügbar",
  locked: "Gesperrt",
  coming: "Bald verfügbar",
};

export function nodesByTrack(curriculum: Curriculum, track: TrackId): ModuleNode[] {
  return curriculum.nodes
    .filter((n) => n.track === track)
    .sort((a, b) => a.order - b.order);
}

export interface ChapterGroup {
  group: string;
  nodes: ModuleNode[];
}

export function groupByChapter(nodes: ModuleNode[]): ChapterGroup[] {
  const out: ChapterGroup[] = [];
  const idx = new Map<string, ChapterGroup>();
  for (const n of nodes) {
    const key = n.group ?? "Module";
    let g = idx.get(key);
    if (!g) {
      g = { group: key, nodes: [] };
      idx.set(key, g);
      out.push(g);
    }
    g.nodes.push(n);
  }
  return out;
}

export interface WorldStats {
  total: number;
  done: number;
  pct: number;
  chapters: number;
  comingSoon: number;
}

export function worldStats(
  curriculum: Curriculum,
  progress: UserProgress,
  track: TrackId
): WorldStats {
  const nodes = nodesByTrack(curriculum, track);
  const chapters = new Set(nodes.map((n) => n.group ?? "Module")).size;
  const comingSoon = nodes.filter((n) => n.comingSoon).length;
  const wp = progress.weltProgress?.[track];
  if (wp && wp.total > 0) {
    return {
      total: wp.total,
      done: wp.done,
      pct: Math.round((wp.done / wp.total) * 100),
      chapters,
      comingSoon,
    };
  }
  const done = nodes.filter((n) => progress.completedNodeIds.includes(n.id)).length;
  const total = nodes.length;
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0, chapters, comingSoon };
}
