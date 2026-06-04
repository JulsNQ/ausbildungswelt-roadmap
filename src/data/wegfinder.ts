import type { TrackId } from "@/types";

export type WegScore = Partial<Record<TrackId, number>>;

export interface WFOption {
  label: string;
  weights: WegScore;
}
export interface WFQuestion {
  id: string;
  q: string;
  options: WFOption[];
}

/**
 * "Welcher Weg passt zu mir?" — 10 Fragen, fundiert auf den echten Unterschieden
 * aus der Traivend-Ausbildung (Travis): Haltedauer, Trade-Frequenz, Geduld, Tempo/Stress,
 * Reaktion vs. Analyse, Tools, CRV vs. Trefferquote.
 */
export const wegFinderQuestions: WFQuestion[] = [
  {
    id: "hold",
    q: "Wie lange willst du eine Position typischerweise halten?",
    options: [
      { label: "Sekunden bis wenige Minuten — schnell rein, schnell raus", weights: { scalping: 2 } },
      { label: "Über den Tag — ich lasse Trades laufen", weights: { intraday: 2 } },
      { label: "Je nach Tagesrichtung, auch mal größere Bewegungen", weights: { bias: 2 } },
    ],
  },
  {
    id: "freq",
    q: "Wie viele Trades pro Tag fühlen sich für dich richtig an?",
    options: [
      { label: "Viele (10+) — ich nutze jede Gelegenheit", weights: { scalping: 2 } },
      { label: "Wenige (2–6), dafür gezielt", weights: { intraday: 2 } },
      { label: "Nur selektiv, mit klarer Tagesrichtung", weights: { bias: 2 } },
    ],
  },
  {
    id: "patience",
    q: "Wie geduldig bist du beim Warten auf ein Setup?",
    options: [
      { label: "Wenig — Warten nervt mich, ich will Action", weights: { scalping: 2 } },
      { label: "Sehr — ich warte geduldig, auch lange", weights: { intraday: 2 } },
      { label: "Ich bereite lieber vor und warte aufs A-Setup", weights: { bias: 2, intraday: 1 } },
    ],
  },
  {
    id: "tempo",
    q: "Schnelle Long-/Short-Wechsel und hohes Tempo…",
    options: [
      { label: "…geben mir Energie, ich bleibe dabei ruhig", weights: { scalping: 2 } },
      { label: "…sind okay, aber lieber etwas entspannter", weights: { intraday: 2 } },
      { label: "…vermeide ich — ich plane lieber im Voraus", weights: { bias: 2 } },
    ],
  },
  {
    id: "decide",
    q: "Wie entscheidest du am liebsten?",
    options: [
      { label: "Reaktiv, aus dem Live-Geschehen, in Sekunden", weights: { scalping: 2 } },
      { label: "Nach Setup-Plan im Tagesverlauf", weights: { intraday: 2 } },
      { label: "Analytisch, nach gründlicher Vorbereitung", weights: { bias: 2 } },
    ],
  },
  {
    id: "focus",
    q: "Wie viel ununterbrochene Konzentration kannst du geben?",
    options: [
      { label: "Lange, hochfokussiert — ich verpasse kein Event", weights: { scalping: 2 } },
      { label: "Gezielte Zeitfenster über den Tag", weights: { intraday: 2 } },
      { label: "Kurze Analyse vor dem Handelstag, dann gezielt", weights: { bias: 2 } },
    ],
  },
  {
    id: "tools",
    q: "Womit arbeitest du am liebsten?",
    options: [
      { label: "Orderflow, Footprint, Bookmap, Tick-Charts (Echtzeit)", weights: { scalping: 2 } },
      { label: "Smart Money Concept, Struktur, Liquidität", weights: { intraday: 2 } },
      { label: "Markttendenz lesen — Tagesrichtung, Marktphase, Volumen & Price Action", weights: { bias: 2 } },
    ],
  },
  {
    id: "rr",
    q: "Was ist dir wichtiger?",
    options: [
      { label: "Hohe Trefferquote, viele kleine Gewinne", weights: { scalping: 2 } },
      { label: "Großes Chance-Risiko, größere Ziele", weights: { intraday: 2, bias: 1 } },
      { label: "Marktphase & Wahrscheinlichkeit richtig einschätzen", weights: { bias: 2 } },
    ],
  },
  {
    id: "stress",
    q: "Wie gehst du mit Stress und Emotionen im Trade um?",
    options: [
      { label: "Ich bleibe auch unter Zeitdruck eiskalt", weights: { scalping: 2 } },
      { label: "Ruhiger Rahmen hilft mir, sauber zu handeln", weights: { intraday: 2 } },
      { label: "Klare Vorbereitung nimmt mir den Stress", weights: { bias: 2 } },
    ],
  },
  {
    id: "appeal",
    q: "Was reizt dich am meisten?",
    options: [
      { label: "Das Geschehen im Orderbuch in Echtzeit lesen", weights: { scalping: 2 } },
      { label: "Größere Tagesbewegungen sauber mitnehmen", weights: { intraday: 2 } },
      { label: "Den Markt vorher durchschauen und die Richtung bestimmen", weights: { bias: 2 } },
    ],
  },
];

export interface WegResult {
  track: TrackId;
  score: number;
}

/** answers = pro Frage der gewählte Options-Index (oder null). Liefert Ranking der Wege. */
export function scoreWege(answers: (number | null)[]): WegResult[] {
  const totals: Record<string, number> = { scalping: 0, intraday: 0, bias: 0 };
  wegFinderQuestions.forEach((qu, i) => {
    const a = answers[i];
    if (a == null) return;
    const opt = qu.options[a];
    if (!opt) return;
    for (const [t, w] of Object.entries(opt.weights)) totals[t] = (totals[t] ?? 0) + (w ?? 0);
  });
  return (["scalping", "intraday", "bias"] as TrackId[])
    .map((track) => ({ track, score: totals[track] ?? 0 }))
    .sort((a, b) => b.score - a.score);
}
