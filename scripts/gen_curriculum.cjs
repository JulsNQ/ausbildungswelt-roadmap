// Erzeugt src/data/curriculum.ts + src/data/progress.ts aus data/abw-full.json,
// angereichert mit Metadaten aus data/synth.json + data/areas.json (per Namensabgleich).
const fs = require("fs");
const ROOT = "C:/Users/Slesh/Desktop/ausbildungswelt-roadmap";
const full = JSON.parse(fs.readFileSync(ROOT + "/data/abw-full.json", "utf8"));
const synth = JSON.parse(fs.readFileSync(ROOT + "/data/synth.json", "utf8"));
let areas = [];
try { areas = JSON.parse(fs.readFileSync(ROOT + "/data/areas.json", "utf8")); } catch (e) {}

// ---- Metadaten-Pool aufbauen ----
const pool = [];
(synth.nodes || []).forEach(n => pool.push({
  label: n.label, purpose: n.purpose, outcome: n.outcome, howToStart: n.how_to_start,
  prerequisites: n.prerequisites, keyTopics: n.key_topics, recommendedTutorials: n.recommended_tutorials, timingNote: n.timing_note,
}));
(areas || []).forEach(a => (a.modules || []).forEach(m => pool.push({
  label: m.name, purpose: m.purpose, outcome: m.outcome, howToStart: m.how_to_start,
  prerequisites: m.prerequisites, keyTopics: m.key_topics, recommendedTutorials: m.recommended_tutorials, timingNote: m.timing_note,
})));

const norm = s => (s || "").toLowerCase().replace(/[^a-zäöüß0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const toks = s => new Set(norm(s).split(" ").filter(w => w.length > 2));
function bestMeta(label) {
  const lt = toks(label); if (!lt.size) return null;
  let best = null, bestScore = 0;
  for (const p of pool) {
    const pt = toks(p.label); if (!pt.size) continue;
    let inter = 0; lt.forEach(w => { if (pt.has(w)) inter++; });
    const score = inter / Math.max(lt.size, 1);
    if (score > bestScore) { bestScore = score; best = p; }
  }
  return bestScore >= 0.5 ? best : null;
}

const kebab = s => norm(s).replace(/ /g, "-").slice(0, 48);

// "Für wen / Warum" je Weg (Entscheidungshilfe)
const WEGE_INFO = {
  scalping: {
    forWhom: "Für schnelle, ungeduldige Trader",
    why: "Viele Trades, kurze Haltedauer (M1/M5), Fokus auf Trefferquote. Du willst aktiv am Markt sein und schnell entscheiden.",
  },
  intraday: {
    forWhom: "Wenn du Trades länger laufen lässt",
    why: "Größere Tagesbewegungen mit Smart Money Concept — inkl. Dominik's Edge. Weniger Trades, mehr Geduld, größeres Chance-Risiko.",
  },
  bias: {
    forWhom: "Für strukturierte, analytische Trader",
    why: "Lerne, die aktuelle Markttendenz (Bias) systematisch zu lesen: woher kommt der Markt, welche Phase, wohin tendiert er heute — klare Long/Short/Range-Richtung. Kaans Kern-Methodik wie bei Institutionen, inkl. Bias-Charakteristiken & Bias-System. So weißt du immer, WAS du WANN tust.",
  },
};

const tracks = full.worlds.map((w, i) => ({
  id: w.track, name: w.name, sub: w.sub, color: w.color, kind: w.kind, order: i + 1,
  ...(WEGE_INFO[w.track] || {}),
}));

// Gezielte Travis-Texte (überschreiben die Fuzzy-Zuordnung), falls vorhanden.
let moduleMeta = {};
try {
  const arr = JSON.parse(fs.readFileSync(ROOT + "/data/module-meta.json", "utf8"));
  (Array.isArray(arr) ? arr : (arr.modules || [])).forEach((m) => {
    if (m && m.label) moduleMeta[norm(m.label)] = m;
  });
  console.log("module-meta geladen:", Object.keys(moduleMeta).length);
} catch (e) { /* optional */ }

const nodes = [];
const firstByTrack = {}, lastByTrack = {};
full.worlds.forEach(w => {
  let order = 0; const seen = {};
  w.chapters.forEach(ch => {
    ch.modules.forEach(m => {
      order++;
      let id = w.track + "-" + kebab(m.n);
      while (seen[id]) id = id + "-x"; seen[id] = 1;
      const fuzzy = bestMeta(m.n) || {};
      const mm = moduleMeta[norm(m.n)] || {};
      const meta = {
        purpose: mm.purpose || fuzzy.purpose,
        outcome: mm.outcome || fuzzy.outcome,
        howToStart: mm.how_to_start || fuzzy.howToStart,
        prerequisites: mm.prerequisites || fuzzy.prerequisites,
        keyTopics: (mm.key_topics && mm.key_topics.length) ? mm.key_topics : fuzzy.keyTopics,
        recommendedTutorials: (mm.recommended_tutorials && mm.recommended_tutorials.length) ? mm.recommended_tutorials : fuzzy.recommendedTutorials,
        timingNote: mm.timing_note || fuzzy.timingNote,
      };
      const node = {
        id, label: m.n, track: w.track, group: ch.name, order,
        tier: w.track === "mastermind" ? "mastermind" : "beide",
      };
      if (m.coming) node.comingSoon = true;
      if (typeof m.l === "number") node.lessonCount = m.l;
      if (meta.purpose) node.purpose = meta.purpose;
      if (meta.outcome) node.outcome = meta.outcome;
      if (meta.howToStart) node.howToStart = meta.howToStart;
      if (meta.prerequisites) node.prerequisites = meta.prerequisites;
      if (meta.keyTopics && meta.keyTopics.length) node.keyTopics = meta.keyTopics.slice(0, 8);
      if (meta.recommendedTutorials && meta.recommendedTutorials.length) node.recommendedTutorials = meta.recommendedTutorials.slice(0, 6);
      if (meta.timingNote) node.timingNote = meta.timingNote;
      nodes.push(node);
      if (!firstByTrack[w.track]) firstByTrack[w.track] = id;
      lastByTrack[w.track] = id;
    });
  });
});

// ---- prereqIds / unlocks ----
const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
const perTrack = {};
nodes.forEach(n => (perTrack[n.track] = perTrack[n.track] || []).push(n));
Object.values(perTrack).forEach(list => {
  list.sort((a, b) => a.order - b.order);
  for (let i = 1; i < list.length; i++) { list[i].prereqIds = [list[i - 1].id]; list[i - 1].unlocks = [list[i].id]; }
});
// Fundament-Ende -> erste Node jeder Welt
const wegTracks = ["scalping", "intraday", "bias"];
if (lastByTrack.fundament) {
  const f = byId[lastByTrack.fundament]; f.unlocks = f.unlocks || [];
  wegTracks.forEach(t => { if (firstByTrack[t]) { f.unlocks.push(firstByTrack[t]); byId[firstByTrack[t]].prereqIds = [lastByTrack.fundament]; } });
}
// Welt-Ende -> Finale-Start
if (full.convergeFinale && firstByTrack.finale) {
  wegTracks.forEach(t => { if (lastByTrack[t]) { const l = byId[lastByTrack[t]]; l.unlocks = (l.unlocks || []).concat([firstByTrack.finale]); } });
  byId[firstByTrack.finale].prereqIds = wegTracks.map(t => lastByTrack[t]).filter(Boolean);
}

// ---- progress (Demo) ----
const fundamentIds = nodes.filter(n => n.track === "fundament").map(n => n.id);
const biasNodes = nodes.filter(n => n.track === "bias").sort((a, b) => a.order - b.order);
const biasDone = biasNodes.slice(0, 6).map(n => n.id);
const sampleProgress = {
  currentNodeId: (biasNodes[6] || biasNodes[biasNodes.length - 1] || {}).id,
  completedNodeIds: [...fundamentIds, ...biasDone],
  tier: "beide",
  chosenWeg: "bias",
  weltProgress: {
    scalping: { done: 0, total: 498 },
    intraday: { done: 0, total: 363 },
    bias: { done: 215, total: 509 },
  },
};

const header = "// AUTO-GENERIERT aus data/abw-full.json (+ Travis-Metadaten). Nicht von Hand editieren — gen_curriculum.js erneut laufen lassen.\n";
const currTs = header + 'import type { Curriculum } from "@/types";\n\nexport const curriculum: Curriculum = ' +
  JSON.stringify({ tracks, nodes, convergeFinale: full.convergeFinale }, null, 2) + ";\n";
fs.writeFileSync(ROOT + "/src/data/curriculum.ts", currTs);

const progTs = header + 'import type { UserProgress } from "@/types";\n\nexport const sampleProgress: UserProgress = ' +
  JSON.stringify(sampleProgress, null, 2) + ";\n";
fs.writeFileSync(ROOT + "/src/data/progress.ts", progTs);

const counts = {}; nodes.forEach(n => counts[n.track] = (counts[n.track] || 0) + 1);
console.log("nodes total:", nodes.length, "| per track:", JSON.stringify(counts));
const enriched = nodes.filter(n => n.purpose || n.outcome).length;
console.log("mit Metadaten angereichert:", enriched + "/" + nodes.length, "| comingSoon:", nodes.filter(n => n.comingSoon).length);
