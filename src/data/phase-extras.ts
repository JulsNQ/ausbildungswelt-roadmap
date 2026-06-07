// Zusatz-Infos je Phase + Mastermind-Angebote + OFM-Zugang.
// Modular gehalten, damit die große phases.ts unangetastet bleibt.
// Inhalte treu aus leitfaden.txt / curriculum.ts abgeleitet (nichts erfunden).

export interface PhaseExtra {
  /** Was kannst du nach dieser Phase? */
  outcome: string;
  /** Wann/Reihenfolge anschauen, Aufzeichnung vs. live. */
  timingNote?: string;
}

export const phaseExtras: Record<number, PhaseExtra> = {
  1: {
    outcome:
      "Du nimmst den Markt nicht mehr zufällig wahr, sondern erkennst Strukturen, Wahrscheinlichkeiten und wiederkehrende Verhaltensmuster – und kannst eigene Bias-Analysen für NQ und ES erstellen.",
    timingNote:
      "Live-Calls brauchst du hier noch nicht – die laufen separat über den Mastermind-Bereich.",
  },
  2: {
    outcome:
      "Deine Plattformen (Atas oder TradingView, optional Bookmap) laufen sauber inkl. Replay und Datenfeed – du bist technisch bereit für die Beobachtungsphase.",
  },
  3: {
    outcome:
      "Du verstehst die Marktmechanik und das Verhalten von Käufern und Verkäufern und kannst Marktverhalten lesen – ganz ohne schon aktiv zu traden.",
    timingNote:
      "Bevorzugte Beobachtungszeit ist 15–18 Uhr (US-Open) – wichtigste Phase, nicht überspringen.",
  },
  4: {
    outcome:
      "Du erkennst Marktcharakteristika (Konsolidierung, Akkumulation, Distribution, Exhaustion, Fakeouts) sicher und kannst begründen, ob und warum eine Situation handelbar war.",
  },
  5: {
    outcome:
      "Du kennst die Scalping- und Intraday-Ansätze und hast pro Ansatz 10 dokumentierte Beispiele (Gewinner und Verlierer) – die Basis für deine spätere Edge.",
    timingNote: "Für das Scalping-Research lohnt sich ein Bookmap-Monats-Abo.",
  },
  6: {
    outcome:
      "Du wendest deine Setups am Live-Markt (oder im Replay) an und dokumentierst pro Setup 4 Beispiele (2 Win, 2 Loss) inkl. Fill-or-Kill-Management.",
    timingNote: "Ab hier darfst du deine Trades in TradeTracer dokumentieren.",
  },
  7: {
    outcome:
      "Du hast dich auf deine 2 Lieblings-Setups spezialisiert, handelst konsistent nach festen Regeln und kennst dein Verhalten im aktiven Trading.",
    timingNote:
      "Keine neuen Videos – der Fokus liegt voll auf Praxis und Routine.",
  },
  8: {
    outcome:
      "Du kennst deine Trading-Persönlichkeit – welcher Stil, welcher Markt und welches Chart-Setup am besten zu dir passen.",
    timingNote:
      "Der Test ist in die Ausbildungswelt integriert und liefert direkt eine Empfehlung (keine Vorschrift).",
  },
  9: {
    outcome:
      "Du hast einen verbindlichen, schriftlichen Trading-Plan, der Markt, Ansatz, Setups, Regeln sowie Risiko-, Zeit- und Tageslimits klar festlegt – deine Grundlage für konsistenten, regelbasierten Handel.",
    timingNote:
      "Keine neuen Videos – du verdichtest deine bisherige Erfahrung zu einem klaren Plan.",
  },
  10: {
    outcome:
      "Du baust über mehrere Monate eine konstante Performance-Statistik auf (empf. mind. 3 positive Monate) und bist bereit für den Schritt ins EK/FK.",
    timingNote:
      "Research-, Psychologie- und Echtgeld-Module begleitend; erst ins EK/FK, wenn die Statistik über mehrere Monate trägt.",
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
  /** Gehört zur höchsten Stufe „Exzellenz Mastermind“ (eigene Sektion). */
  excellence?: boolean;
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
    label: "1:1-Mentoring mit Kian",
    purpose: "Persönliches 1:1-Mentoring direkt mit Kian auf dem Weg zum hauptberuflichen Trader.",
    outcome: "Individuelles Mentoring mit personalisierten Aufgaben und persönlicher Performance-Kontrolle.",
    timingNote: "Plätze stark begrenzt, Qualität über Quantität; rein persönliche Termine.",
    excellence: true,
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
