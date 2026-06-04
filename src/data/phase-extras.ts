// Zusatz-Infos je Phase + Mastermind-Angebote + OFM-Zugang.
// Modular gehalten, damit die große phases.ts unangetastet bleibt.
// Inhalte treu aus leitfaden.txt / curriculum.ts abgeleitet (nichts erfunden).

export interface PhaseExtra {
  /** Was kannst du nach dieser Phase? */
  outcome: string;
  /** Wie fängst du in dieser Phase an? */
  howToStart: string;
  /** Wann/Reihenfolge anschauen, Aufzeichnung vs. live. */
  timingNote: string;
}

export const phaseExtras: Record<number, PhaseExtra> = {
  1: {
    outcome:
      "Du nimmst den Markt nicht mehr zufällig wahr, sondern erkennst Strukturen, Wahrscheinlichkeiten und wiederkehrende Verhaltensmuster – und kannst eigene M15- und Bias-Analysen für NQ und ES erstellen.",
    howToStart:
      "Starte mit dem Onboarding, dann Grundverständnis → Analyse → Bias. Erst Verständnis aufbauen, danach die ersten M15- und Bias-Analysen erstellen und mit den Musterlösungen abgleichen.",
    timingNote:
      "Alles Aufzeichnungen – in der gelisteten Reihenfolge schauen (Onboarding zuerst). Jedes Video 2× ansehen: 1. Durchgang Verständnis, 2. Durchgang Notizen. Live-Calls brauchst du hier noch nicht – die laufen separat über den Mastermind-Bereich.",
  },
  2: {
    outcome:
      "Deine Plattformen (Atas oder TradingView, optional Bookmap) laufen sauber inkl. Replay und Datenfeed – du bist technisch bereit für die Beobachtungsphase.",
    howToStart:
      "Konfiguriere zuerst eine Plattform (Atas oder TradingView). Datenfeed prüfen, dann mit eigenen Bias-Analysen an ausgewählten Tagen üben und mit Musterlösung abgleichen.",
    timingNote:
      "Setup-Videos in Reihenfolge (Technische Grundlagen → Datenfeed → Plattformen). Aufzeichnungen; bei Unsicherheit ins jeweilige Modul zurückspringen.",
  },
  3: {
    outcome:
      "Du verstehst die Marktmechanik und das Verhalten von Käufern und Verkäufern und kannst Marktverhalten lesen – ganz ohne schon aktiv zu traden.",
    howToStart:
      "Erst die Orderflow- und Management-Module schauen, dann mind. 2 Wochen täglich 60–90 Min beobachten (Woche 1 Price Action/FPC, Woche 2 Bookmap) – bewusst ohne Trades.",
    timingNote:
      "Wichtigste Phase – nicht überspringen. Bevorzugte Beobachtungszeit 15–18 Uhr (US-Open). Aufzeichnungen + eigene Live-Beobachtung; noch keine Webinarpflicht.",
  },
  4: {
    outcome:
      "Du erkennst Marktcharakteristika (Konsolidierung, Akkumulation, Distribution, Exhaustion, Fakeouts) sicher und kannst begründen, ob und warum eine Situation handelbar war.",
    howToStart:
      "Erst die Fortgeschrittenen-Fundament-Module inkl. Orderflow Workshop schauen, dann je Charakteristik 10 Situationen in den Charts heraussuchen und schriftlich begründen.",
    timingNote:
      "Module der Reihe nach ansehen, danach praktisch anwenden. Aufzeichnungen.",
  },
  5: {
    outcome:
      "Du kennst die Scalping- und Intraday-Ansätze und hast pro Ansatz 10 dokumentierte Beispiele (Gewinner und Verlierer) – die Basis für deine spätere Edge.",
    howToStart:
      "Entscheide dich zunächst für Scalping ODER Intraday (gern auch beides). Pro Ansatz 10 Beispiele dokumentieren (Verlauf, Marktsituation, Location, Entry, SL, TP).",
    timingNote:
      "Strategie-Videos zuerst, dann das Research. Aufzeichnungen; Bookmap fürs Scalping-Research empfohlen (Monats-Abo lohnt sich).",
  },
  6: {
    outcome:
      "Du wendest deine Setups am Live-Markt (oder im Replay) an und dokumentierst pro Setup 4 Beispiele (2 Win, 2 Loss) inkl. Fill-or-Kill-Management.",
    howToStart:
      "Live-Markt-Analyse schauen, dann pro Setup 4 Beispiele traden (Replay möglich) und in TradeTracer einpflegen.",
    timingNote:
      "Live-Markt-Modul zuerst. Trades live oder im Replay; ab hier darfst du in TradeTracer dokumentieren.",
  },
  7: {
    outcome:
      "Du hast dich auf deine 2 Lieblings-Setups spezialisiert, handelst konsistent nach festen Regeln und kennst dein Verhalten im aktiven Trading.",
    howToStart:
      "Wähle 2 Setups aus Phase 6, definiere vorab feste Regeln (Risiko, Handelszeiten, Tages-/Trade-Limits) und handle sie aktiv in einem Markt – jeder Trade vollständig dokumentiert.",
    timingNote:
      "Keine neuen Videos – der Fokus liegt voll auf Praxis und Routine.",
  },
  8: {
    outcome:
      "Du kennst deine Trading-Persönlichkeit – welcher Stil, welcher Markt und welches Chart-Setup am besten zu dir passen.",
    howToStart:
      "Edge-Schmiede schauen, dann den integrierten Persönlichkeitstest (10–20 Fragen) absolvieren und das Ergebnis als Fokus-Empfehlung einordnen.",
    timingNote:
      "Der Test ist in die Ausbildungswelt integriert und liefert direkt ein Ergebnis. Es ist eine Empfehlung, keine Vorschrift.",
  },
  9: {
    outcome:
      "Du baust über mehrere Monate eine konstante Performance-Statistik auf (empf. mind. 3 positive Monate) und bist bereit für den Schritt ins EK/FK.",
    howToStart:
      "Nach deinem Tradingplan strukturiert im Demo handeln, jeden Trade im Journal (TradeTracer) dokumentieren und wöchentliche Reflexionen schreiben.",
    timingNote:
      "Research-, Psychologie- und Echtgeld-Module begleitend schauen. Erst ins EK/FK, wenn die Statistik über mehrere Monate trägt.",
  },
};

// ---------------------------------------------------------------------------
// Mastermind – parallele Live-Begleitung (gated). Echte Inhalte aus curriculum.ts.
// ---------------------------------------------------------------------------
export interface MastermindOffer {
  label: string;
  purpose: string;
  outcome: string;
  timingNote: string;
  comingSoon?: boolean;
  /** Für ALLE Mitglieder verfügbar (nicht Mastermind-exklusiv) → nicht gesperrt. */
  forAll?: boolean;
}

export const mastermindOffers: MastermindOffer[] = [
  {
    label: "Sonntags-Webinar (Handelsverlauf)",
    purpose: "Wöchentliches Sonntags-Webinar zum Handelsverlauf – Marktvorbereitung und Wochenausblick.",
    outcome: "Du startest mit frischem Marktverständnis in die neue Handelswoche.",
    timingNote: "Sonntags live über den Stream in der Ausbildungswelt (nicht Zoom), auch als Aufzeichnung.",
    forAll: true,
  },
  {
    label: "Wöchentliche Live-Tradings",
    purpose: "Regelmäßige, teils spontane Live-Sessions (auch abends), in denen Kaan/das Team die Theorie in Echtzeit am Markt umsetzen.",
    outcome: "Du siehst Bias- und Marktanalyse live in Aktion und kannst direkt Fachfragen stellen.",
    timingNote: "Live-Teilnahme empfohlen; alle Sessions werden aufgezeichnet.",
  },
  {
    label: "FAQ-Calls / Open Floor",
    purpose: "Offene Q&A-Calls, in denen deine individuellen Fragen rund um die Ausbildung beantwortet werden.",
    outcome: "Du bekommst deine individuellen Fragen direkt beantwortet und schließt Verständnislücken.",
    timingNote: "Jede Woche; live teilnehmen, um eigene Fragen zu stellen – sonst Aufzeichnung.",
  },
  {
    label: "Special Events",
    purpose: "Unregelmäßige Events zu Sonderthemen, Tools oder spontanen Trainings.",
    outcome: "Du erhältst Zusatzwissen und Impulse über den Standard-Lehrplan hinaus.",
    timingNote: "Termine flexibel – Kalender im Auge behalten; teils nur live.",
  },
  {
    label: "Excellence 1:1 (Kian)",
    purpose: "Persönliches 1:1-Mentoring direkt mit Kian auf dem Weg zum hauptberuflichen Trader.",
    outcome: "Individuelles Mentoring mit personalisierten Aufgaben und persönlicher Performance-Kontrolle.",
    timingNote: "Plätze stark begrenzt, Qualität über Quantität; rein persönliche Termine.",
    comingSoon: true,
  },
];

// ---------------------------------------------------------------------------
// Orderflow Mastery – Zugänge & Organisation (WhatsApp).
// HINWEIS: whatsappUrl ist ein Platzhalter – hier den echten Link eintragen.
// ---------------------------------------------------------------------------
export const ofmAccess = {
  title: "Orderflow Mastery – Zugänge & Organisation",
  description:
    "Für Freischaltungen, Zugänge und alles Organisatorische ist Richard dein Ansprechpartner. Schreib ihm einfach direkt auf WhatsApp – er kümmert sich darum.",
  whatsappUrl:
    "https://wa.me/4915251061197?text=" +
    encodeURIComponent(
      "Hallo Richard, ich bin in der Ausbildungswelt und brauche Hilfe bei Zugängen / Freischaltungen / Organisatorischem.",
    ),
  whatsappLabel: "Richard auf WhatsApp schreiben",
};
