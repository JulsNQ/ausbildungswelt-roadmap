// Lokale, KI-gestützte Antwort-Engine für den Roadmap-Lotsen.
//
// Arbeitet rein lokal/heuristisch (kein Netzwerk) und – wichtig – PHASEN-BASIERT,
// passend zur sichtbaren 9-Phasen-Roadmap. Nutzt phases + phase-extras +
// mastermindOffers + den echten Phasen-Fortschritt + den gewählten Zugang (Tier).
//
// Modul-/Phasen-Referenzen werden als "phase:N" kodiert; der Chat rendert daraus
// klickbare Chips, die per CustomEvent zur Phase springen.

import type { ChatMessage, Tier } from "@/types";
import { phases, type LeitfadenPhase } from "@/data/phases";
import { phaseExtras, mastermindOffers, ofmAccess } from "@/data/phase-extras";

export interface AssistantContext {
  /** Erste nicht abgeschlossene Phase (Nummer). */
  currentPhase: number;
  /** Abgeschlossene Phasen (Nummern). */
  donePhases: number[];
  /** Gewählter Zugang. */
  tier: Tier;
}

let idCounter = 0;
function makeId(): string {
  idCounter += 1;
  return `assistant-${Date.now()}-${idCounter}`;
}

function msg(content: string, refs?: number[]): ChatMessage {
  return {
    id: makeId(),
    role: "assistant",
    content,
    nodeRefs: refs && refs.length ? refs.map((n) => `phase:${n}`) : undefined,
  };
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function includesAny(haystack: string, needles: string[]): boolean {
  return needles.some((n) => haystack.includes(n));
}

function byNumber(n: number): LeitfadenPhase | undefined {
  return phases.find((p) => p.number === n);
}

/** Findet eine Phase per freiem Text (Titel-Token-Overlap). */
function findPhaseByText(raw: string): LeitfadenPhase | undefined {
  const q = normalize(raw);
  if (!q) return undefined;
  // direkte Phasennummer ("phase 4", "phase4")
  const numMatch = q.match(/phase\s*(\d{1,2})/);
  if (numMatch) {
    const p = byNumber(Number(numMatch[1]));
    if (p) return p;
  }
  const stop = new Set(["erklaer", "erklaere", "mir", "das", "die", "der", "was", "ist", "phase", "ueber", "zu", "den", "und", "in", "modul", "thema"]);
  const tokens = q.split(" ").filter((t) => t.length > 2 && !stop.has(t));
  let best: { p: LeitfadenPhase; score: number } | undefined;
  for (const p of phases) {
    const title = normalize(p.title);
    const titleTokens = new Set(title.split(" "));
    let score = 0;
    if (title === q || q.includes(title)) score += 40;
    for (const t of tokens) {
      if (titleTokens.has(t)) score += 12;
      else if (title.includes(t)) score += 6;
    }
    // auch Modulnamen der Phase berücksichtigen
    const mods = normalize(p.theory.flatMap((g) => g.modules).join(" "));
    for (const t of tokens) if (mods.includes(t)) score += 3;
    if (score > 0 && (!best || score > best.score)) best = { p, score };
  }
  return best && best.score >= 6 ? best.p : undefined;
}

function lessonCount(p: LeitfadenPhase): number {
  return p.theory.reduce((a, g) => a + (g.lessonCount ?? 0), 0);
}

// ---------------------------------------------------------------------------
// Antwort-Bausteine (phasen-basiert)
// ---------------------------------------------------------------------------

function answerWhereToStart(ctx: AssistantContext): ChatMessage {
  const cur = byNumber(ctx.currentPhase) ?? phases[0];
  const ex = phaseExtras[cur.number];
  const isStart = ctx.donePhases.length === 0;
  return msg(
    [
      isStart
        ? "Du startest ganz vorne – bei **Phase 1**. Geh die Phasen der Reihe nach durch, eine nach der anderen."
        : `Dein Fortschritt ist gespeichert. Weiter geht's bei **Phase ${cur.number}: ${cur.title}**.`,
      "",
      ex?.howToStart ? `**So fängst du an:** ${ex.howToStart}` : (cur.goal ? `**Ziel:** ${cur.goal}` : ""),
      ex?.timingNote ? `\n**Reihenfolge & wann:** ${ex.timingNote}` : "",
      "\nTipp: Tippe unten auf den Chip, um direkt zur Phase zu springen.",
    ].filter(Boolean).join("\n"),
    [cur.number],
  );
}

function answerWhatsNext(ctx: AssistantContext): ChatMessage {
  const cur = byNumber(ctx.currentPhase) ?? phases[0];
  const ex = phaseExtras[cur.number];
  const next = byNumber(cur.number + 1);
  return msg(
    [
      `Deine aktuelle Phase ist **Phase ${cur.number}: ${cur.title}** – das ist dein nächster Schritt.`,
      ex?.outcome ? `\n**Was du danach kannst:** ${ex.outcome}` : "",
      ex?.howToStart ? `\n**So fängst du an:** ${ex.howToStart}` : "",
      next ? `\nDanach kommt **Phase ${next.number}: ${next.title}**.` : "\nDanach folgt der Abschluss: Research & Echtgeld.",
    ].filter(Boolean).join("\n"),
    next ? [cur.number, next.number] : [cur.number],
  );
}

function answerTutorialsFirst(ctx: AssistantContext, raw: string): ChatMessage {
  const target = findPhaseByText(raw) ?? byNumber(ctx.currentPhase) ?? phases[0];
  const ex = phaseExtras[target.number];
  if (!target.theory.length) {
    return msg(
      [
        `In **Phase ${target.number}: ${target.title}** gibt es keine neuen Videos – hier liegt der Fokus voll auf der Praxis.`,
        ex?.howToStart ? `\n**So fängst du an:** ${ex.howToStart}` : "",
      ].filter(Boolean).join("\n"),
      [target.number],
    );
  }
  const list = target.theory
    .map((g, i) => `${i + 1}. **${g.group}**${g.lessonCount ? ` _(${g.lessonCount} Lektionen${g.durationLabel ? `, ${g.durationLabel}` : ""})_` : ""}`)
    .join("\n");
  return msg(
    [
      `Für **Phase ${target.number}: ${target.title}** schaust du die Video-Gruppen in dieser Reihenfolge – sie bauen aufeinander auf:`,
      "",
      list,
      ex?.timingNote ? `\n**Wann/Reihenfolge:** ${ex.timingNote}` : "",
      "\nTipp: Jedes Video 2× ansehen – 1. Durchgang Verständnis, 2. Durchgang Notizen.",
    ].filter(Boolean).join("\n"),
    [target.number],
  );
}

function answerRecordingsVsLive(ctx: AssistantContext): ChatMessage {
  const lines = [
    "Faustregel: **Den Lehrplan (die Phasen-Videos) schaust du als Aufzeichnung in deinem Tempo** – jederzeit, beliebig oft, in der angegebenen Reihenfolge.",
    "**Live solltest du dabei sein, wenn du Fragen hast** – das passiert über die Mastermind-Live-Formate (Live-Tradings, FAQ-/Open-Floor-Calls). Verpasstes gibt es als Aufzeichnung.",
    "",
    "Konkret pro Mastermind-Format:",
    ...mastermindOffers.slice(0, 4).map((m) => `• **${m.label}** — ${m.timingNote}`),
    "",
    ctx.tier === "mastermind"
      ? "Du hast **Mastermind** – nutz die Live-Calls aktiv für deine Fragen."
      : "Du bist im **Orderflow Mastery**-Zugang: Du lernst über die Phasen-Aufzeichnungen, ganz ohne Termindruck. Die Live-Formate kommen mit Mastermind dazu.",
  ];
  return msg(lines.join("\n"));
}

function answerLiveWebinars(ctx: AssistantContext): ChatMessage {
  const lines = [
    "Die Live-Formate laufen **parallel** zu den Phasen über den **Mastermind**-Bereich:",
    "",
    ...mastermindOffers.map((m) => `• **${m.label}**${m.comingSoon ? " _(bald)_" : ""} — ${m.timingNote}`),
    "",
    "Fixpunkt der Woche ist das **Sonntags-Sonderwebinar** (Marktvorbereitung & Wochenausblick).",
    ctx.tier === "mastermind"
      ? ""
      : "_Hinweis: Diese Live-Formate gehören zum **Mastermind**-Zugang. Mit Orderflow Mastery (Basis) lernst du über die Aufzeichnungen._",
  ];
  return msg(lines.filter(Boolean).join("\n"));
}

function answerOfmVsMastermind(ctx: AssistantContext): ChatMessage {
  const mmList = mastermindOffers.map((m) => `• **${m.label}**${m.comingSoon ? " _(bald)_" : ""}`).join("\n");
  const status = ctx.tier === "mastermind"
    ? "Du hast aktuell **Mastermind** – voller Zugang inkl. aller Live-Formate."
    : "Du bist aktuell im **Orderflow Mastery**-Zugang (Basis) – die Live-Formate sind für dich gesperrt.";
  return msg(
    [
      "Es gibt zwei Zugangs-Stufen – **derselbe Lehrplan (die 9 Phasen)**, aber unterschiedlich viel Live-Begleitung:",
      "",
      "**Orderflow Mastery (Basis)**",
      "Der komplette Lehrplan als Aufzeichnungen in deinem Tempo – die 9 Phasen von Grundlagen & Bias bis zur Performance-Evaluation.",
      "",
      "**Mastermind (voller Zugang)**",
      "Alles aus der Basis **plus** laufende Live-Begleitung:",
      mmList,
      "",
      status,
    ].join("\n"),
  );
}

function answerOrga(): ChatMessage {
  return msg(
    [
      `**${ofmAccess.title}**`,
      "",
      ofmAccess.description,
      "",
      "Den Beitritts-Link findest du im Bereich **Orderflow Mastery – Zugänge & Organisation** direkt unter der Roadmap.",
    ].join("\n"),
  );
}

function describePhase(p: LeitfadenPhase): ChatMessage {
  const ex = phaseExtras[p.number];
  const lc = lessonCount(p);
  const lines = [
    `**Phase ${p.number}: ${p.title}**`,
    p.goal ? `\n**Wofür?** ${p.goal}` : "",
    ex?.outcome ? `\n**Was du danach kannst:** ${ex.outcome}` : "",
    ex?.howToStart ? `\n**So fängst du an:** ${ex.howToStart}` : "",
    ex?.timingNote ? `\n**Reihenfolge & wann:** ${ex.timingNote}` : "",
    lc ? `\n**Umfang:** ${lc} Lektionen · ${p.todos.length} Aufgaben` : (p.todos.length ? `\n**Aufgaben:** ${p.todos.length}` : ""),
  ].filter(Boolean);
  return msg(lines.join("\n"), [p.number]);
}

function answerWhichPath(): ChatMessage {
  return msg(
    [
      "Bis **Phase 4** ist der Weg für alle gleich – Grundlagen, Setup, Orderflow-Verständnis und fortgeschrittenes Bias-Training.",
      "",
      "Deine **Spezialisierung** entscheidest du ab **Phase 5 (Handelsansätze im Research)**: dort wählst du zwischen **Scalping** und **Intraday** (gern erst beides ausprobieren).",
      "",
      "In **Phase 8 (Trader-Persönlichkeit)** hilft dir ein integrierter Test, deinen Stil, Markt und dein Chart-Setup festzulegen.",
    ].join("\n"),
    [5, 8],
  );
}

// ---------------------------------------------------------------------------
// Haupt-Einstieg
// ---------------------------------------------------------------------------

export async function askAssistant(
  question: string,
  ctx: AssistantContext,
): Promise<ChatMessage> {
  const q = normalize(question);
  if (!q) {
    return msg('Stell mir gern eine Frage – z. B. „Wo fange ich an?", „Was kommt als Nächstes?", „Welche Tutorials zuerst?" oder „Unterschied Orderflow Mastery vs. Mastermind?".');
  }

  if (includesAny(q, ["wo fange ich an", "wo anfangen", "womit anfangen", "wie starte ich", "wo starten", "wo beginne ich", "einstieg", "wo stehe ich", "wo bin ich"])) {
    return answerWhereToStart(ctx);
  }
  if (includesAny(q, ["was kommt als naechstes", "was kommt naechstes", "was kommt jetzt", "naechster schritt", "naechste phase", "wie geht es weiter", "weitermachen", "was als naechstes"])) {
    return answerWhatsNext(ctx);
  }
  if (
    includesAny(q, ["orderflow mastery vs", "orderflow vs mastermind", "mastery vs mastermind", "unterschied orderflow", "unterschied mastermind", "basis vs mastermind", "mastermind exklusiv", "voller zugang", "welches paket", "welcher tarif", "welche stufe"]) ||
    (q.includes("mastermind") && includesAny(q, ["unterschied", "vs", "versus", "gegen", "oder orderflow"]))
  ) {
    return answerOfmVsMastermind(ctx);
  }
  if (includesAny(q, ["aufzeichnung", "recording", "replay schauen", "wann schaue ich", "wann anschauen", "live oder aufzeichnung", "live dabei sein", "wann live dabei", "ab wann live", "schon zu beginn"])) {
    return answerRecordingsVsLive(ctx);
  }
  if (includesAny(q, ["welche tutorials", "welches tutorial", "tutorials zuerst", "tutorial zuerst", "welche videos zuerst", "welches video zuerst", "reihenfolge", "womit im modul", "welche videos in"])) {
    return answerTutorialsFirst(ctx, question);
  }
  if (includesAny(q, ["webinar", "live trading", "live tradings", "wann live", "events", "sonntag", "zoom", "open floor", "faq call"]) || (q.includes("mastermind") && includesAny(q, ["wann", "termin", "live", "calls"]))) {
    return answerLiveWebinars(ctx);
  }
  if (includesAny(q, ["whatsapp", "zugang", "zugaenge", "organisation", "orga", "gruppe", "beitreten"])) {
    return answerOrga();
  }
  if (includesAny(q, ["welcher weg", "welche welt", "welcher pfad", "welchen weg", "passt zu mir", "scalping oder", "intraday oder", "spezialisierung", "scalping vs"])) {
    return answerWhichPath();
  }

  // Erklär mir Phase X / Modul-Frage
  if (includesAny(q, ["erklaer", "erklar", "was ist", "was macht", "worum geht", "phase", "modul", "thema"])) {
    const p = findPhaseByText(question);
    if (p) return describePhase(p);
  }
  // Auch ohne Trigger: vielleicht ist eine Phase gemeint.
  const guessed = findPhaseByText(question);
  if (guessed) return describePhase(guessed);

  return msg(
    [
      "Das kann ich dir hier noch nicht sicher beantworten. Probier z. B.:",
      "",
      '• „Wo fange ich an?"',
      '• „Was kommt als Nächstes?"',
      '• „Welche Tutorials zuerst?"',
      '• „Erklär mir Phase 3"',
      '• „Unterschied Orderflow Mastery vs. Mastermind?"',
      '• „Wann Aufzeichnung, wann live dabei?"',
    ].join("\n"),
  );
}
