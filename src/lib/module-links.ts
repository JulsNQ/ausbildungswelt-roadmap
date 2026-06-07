import { curriculum } from "@/data/curriculum";
import type { ModuleNode } from "@/types";

/**
 * "Automatische Links zu den Videoinhalten":
 * Mappt einen Theorie-Modul-Namen (aus den Leitfaden-Phasen) auf die passende
 * Curriculum-Node-ID, damit das bestehende In-App-Modul-Detail (ModuleDetail-Sheet)
 * über onOpenModule(nodeId) geöffnet werden kann.
 *
 * Es gibt KEINE echten Video-URLs in den Daten – wir verlinken bewusst auf das
 * vorhandene Knoten-Detail. Komplett deterministisch (keine Zufalls-/Zeitfunktionen),
 * robust (wirft nie eine Exception).
 */

/**
 * Normalisiert einen String für den Vergleich:
 * lowercase, Umlaute/ß vereinfachen (ä→a, ö→o, ü→u, ß→ss), restliche Diakritika
 * entfernen, Nicht-Alphanumerik zu Leerzeichen, trimmen, Mehrfach-Spaces zu einem.
 */
function normalize(value: string | undefined | null): string {
  if (!value) return "";
  let s = String(value).toLowerCase();
  s = s
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ß/g, "ss");
  // restliche Diakritika (é, ñ, …) entfernen
  s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  // alles Nicht-Alphanumerische zu Leerzeichen
  s = s.replace(/[^a-z0-9]+/g, " ");
  // trim + Mehrfach-Spaces zu einem
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

/**
 * Teilstring-Match mit Schutz gegen Treffer auf sehr kurzen Fragmenten:
 * unter 3 Zeichen nur exakte Gleichheit gelten lassen.
 */
function containsEither(a: string, b: string): boolean {
  if (!a || !b) return false;
  const shorter = Math.min(a.length, b.length);
  if (shorter < 3) return a === b;
  return a.includes(b) || b.includes(a);
}

/** Closeness 0..10 anhand des Längenverhältnisses (je ähnlicher die Länge, desto höher). */
function closeness(a: string, b: string): number {
  const max = Math.max(a.length, b.length);
  if (max === 0) return 0;
  const min = Math.min(a.length, b.length);
  return Math.round((min / max) * 10);
}

/**
 * Bewertet, wie gut ein Knoten zum gesuchten (normalisierten) Modulnamen passt.
 * Höher = besser. 0 = kein Treffer.
 */
function scoreNode(node: ModuleNode, target: string, targetGroup: string): number {
  let score = 0;

  // (a) exakter / Teilstring-Match gegen das Label
  const nLabel = normalize(node.label);
  if (nLabel) {
    if (nLabel === target) {
      score = 100;
    } else if (containsEither(nLabel, target)) {
      score = Math.max(score, 60 + closeness(nLabel, target));
    }
  }

  // (b)/(c) Gruppe und keyTopics – nur prüfen, wenn noch kein exakter Label-Treffer
  if (score < 100) {
    const nGroup = normalize(node.group);
    if (nGroup) {
      if (nGroup === target) score = Math.max(score, 50);
      else if (containsEither(nGroup, target)) score = Math.max(score, 42);
    }

    if (Array.isArray(node.keyTopics)) {
      for (const topic of node.keyTopics) {
        const nTopic = normalize(topic);
        if (!nTopic) continue;
        if (nTopic === target) score = Math.max(score, 48);
        else if (containsEither(nTopic, target)) score = Math.max(score, 38);
      }
    }
  }

  // (d) groupName als zusätzlicher Tiebreaker – nur wenn es überhaupt einen Treffer gibt
  if (score > 0 && targetGroup) {
    const nGroup = normalize(node.group);
    if (nGroup && (nGroup === targetGroup || containsEither(nGroup, targetGroup))) {
      score += 5;
    }
  }

  return score;
}

/**
 * Findet die beste Curriculum-Node-ID für einen Theorie-Modulnamen.
 * Bei Gleichstand gewinnt der erste passende Knoten in Curriculum-Reihenfolge
 * (deterministisch). Kein Treffer → undefined.
 */
export function findNodeIdForModule(
  moduleLabel: string,
  groupName?: string
): string | undefined {
  try {
    const target = normalize(moduleLabel);
    if (!target) return undefined;
    const targetGroup = normalize(groupName);

    let bestId: string | undefined;
    let bestScore = 0;

    for (const node of curriculum.nodes) {
      const score = scoreNode(node, target, targetGroup);
      if (score > bestScore) {
        bestScore = score;
        bestId = node.id;
      }
    }

    return bestScore > 0 ? bestId : undefined;
  } catch {
    return undefined;
  }
}
