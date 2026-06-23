// Daten-Contract für die Traivend-Ausbildungswelt-Roadmap.
// Struktur folgt dem offiziellen Leitfaden-PDF: jede Phase hat einen Video-Block
// (theory) sowie in phase-extras "Was du lernen wirst" / "Was du danach kannst" /
// "Zusätzliche Videos". Aufgaben (practiceIntro/practiceLists/todos) gibt es
// bewusst NUR in Phase 3 & 4 – alle anderen Phasen sind rein lern-/videobasiert.

export type CategoryId = "einstieg" | "vorbereitung" | "edge" | "finale";

export interface PhaseCategory {
  id: CategoryId;
  label: string;
  range: string;
  /** hsl-Tripel ohne hsl(), z.B. "212 90% 60%" */
  color: string;
}

export const categories: PhaseCategory[] = [
  { id: "einstieg", label: "Einstieg ins Trading", range: "Phase 1–4", color: "142 71% 45%" }, // Grün
  { id: "vorbereitung", label: "Vorbereitung Live-Markt", range: "Phase 5–6", color: "217 91% 60%" }, // Blau
  { id: "edge", label: "Findung der Edge", range: "Phase 7–11", color: "258 80% 73%" }, // Lila
  { id: "finale", label: "Finale Phase", range: "Phase 12", color: "45 93% 67%" }, // Gold/Mustard
];

export interface PhaseResource {
  label: string;
  url: string;
  note?: string;
}

export interface TheoryGroup {
  group: string;
  modules: string[];
  lessonCount?: number;
  durationLabel?: string;
}

export interface LeitfadenPhase {
  id: string;
  number: number;
  /** Nur bei Unter-Phasen gesetzt: "a" | "b" | "c". */
  letter?: string;
  title: string;
  category: CategoryId;
  goal?: string;
  theory: TheoryGroup[];
  /** Aufgaben-Block – nur in Phase 3 & 4 befüllt. */
  practiceIntro?: string;
  practiceLists?: { heading: string; items: string[] }[];
  resources?: PhaseResource[];
  todos: string[];
}

/** Anzeige-Label einer Phase, z.B. "7a". */
export function phaseLabel(p: LeitfadenPhase): string {
  return String(p.number) + (p.letter ?? "");
}

/** Anzahl der Haupt-Phasen (Unter-Phasen teilen sich eine Nummer). */
export const mainPhaseCount = 12;

export const leitfadenIntro: string =
  "Der Leitfaden für die Traivend-Ausbildungswelt führt dich Phase für Phase vom ersten Grundlagen-Video bis zum eigenständigen Handel. Jede Phase zeigt dir, was du darin lernst, was du danach kannst und welche Videos dazugehören. Wegen des großen Umfangs solltest du die Inhalte nicht auf einmal konsumieren – arbeite eine Phase nach der anderen durch. Schau die Videos jeweils zweimal: im ersten Durchgang nur für das Verständnis, im zweiten Durchgang machst du ergänzende Notizen. Schließe ein Thema erst ab, wenn du es wirklich verstanden hast. Offene Fragen analysierst du zuerst eigenständig, bevor du sie im Discord stellst – genau dieser eigene Lösungsprozess ist ein wesentlicher Teil des Lerneffekts. Zu jedem Modul gehört eine Abschlussprüfung: Eine Phase gilt erst als abgeschlossen, wenn du alle Prüfungen dieser Phase bestanden hast.";

// finaleSection wird vor `phases` definiert, damit Phase 12 die Researchwelt-Module
// als gemeinsame Quelle referenzieren kann. Bleibt als eigener Export bestehen.
export const finaleSection: { title: string; body: string; theory: TheoryGroup[] } = {
  title: "Research und Wissensfestigung",
  body:
    "Parallel zum Demo- bzw. EK-/FK-Handel solltest du im Research dein bestehendes Wissen festigen und zusätzliche Markterfahrung sammeln. Wiederhole die Videos der Ausbildungswelt regelmäßig, um alte Wissenslücken zu schließen – selbst beim dritten oder vierten Ansehen gewinnst du noch neue Erkenntnisse.",
  theory: [
    {
      group: "Finale Phase – Researchwelt",
      modules: [
        "Einführung Research",
        "Research Orderflow",
        "Research im FPC",
        "Research der Struktur",
        "Research der Handelsansätze",
        "Research des Managements",
        "Research der Bias",
        "Zusatzmodul – Erweiterte Inhalte",
        "Abschluss – Meine Worte an dich",
      ],
    },
  ],
};

export const phases: LeitfadenPhase[] = [
  // ----- Einstieg ins Trading (Phase 1–4) -----
  {
    id: "phase-1",
    number: 1,
    title: "Onboarding + Grundverständnis",
    category: "einstieg",
    theory: [
      {
        group: "Einstieg ins Trading",
        modules: ["Onboarding"],
        lessonCount: 3,
        durationLabel: "1h 35min",
      },
      {
        group: "Grundverständnis",
        modules: [
          "Charttechnisches Grundverständnis",
          "Fundamentales Grundverständnis",
        ],
        lessonCount: 67,
        durationLabel: "5h 46min",
      },
    ],
    todos: [],
  },
  {
    id: "phase-2",
    number: 2,
    title: "Grundlagen-Analyse",
    category: "einstieg",
    theory: [
      {
        group: "Grundlagen-Analyse",
        modules: ["Grundlagen-Analyse"],
      },
    ],
    todos: [],
  },
  {
    id: "phase-3",
    number: 3,
    title: "BIAS + Spielfeldanalyse (Handelsverlaufsanalyse)",
    category: "einstieg",
    theory: [
      {
        group: "Bias",
        modules: ["Bias"],
      },
      {
        group: "Spielfeldanalyse",
        modules: ["Spielfeldanalyse"],
      },
    ],
    practiceIntro:
      "Sobald ein grundlegendes Marktverständnis aufgebaut ist, beginnt das strukturierte Bias-Training. Du strukturierst die Bias zuerst selbst – mit einer Mindmap (am besten in Miro), um die Zusammenhänge aus dem Kopf zu ordnen.",
    todos: [
      "Eine Mindmap über die Bias erstellen",
    ],
    resources: [{ label: "Miro – für die Mindmap", url: "https://miro.com" }],
  },
  {
    id: "phase-4",
    number: 4,
    title: "Technische Grundlagen",
    category: "einstieg",
    theory: [
      {
        group: "Technische Grundlagen",
        modules: ["Technische Grundlagen"],
      },
    ],
    practiceIntro:
      "Installiere und konfiguriere deine bevorzugten Trading-Plattformen. Für den Beginn reicht entweder Atas oder TradingView. Achte bei TradingView darauf, dass du Replay (Balkenwiedergabe) hast – dafür brauchst du mindestens das Essential-Paket; in Atas ist das automatisch enthalten. Bookmap kannst du zunächst über den Discord-Stream nutzen, ein Monats-Abo lohnt sich aber für spätere Übungen. Stelle außerdem sicher, dass dein Datenfeed sauber läuft, damit du für die Beobachtungsphase bereit bist. Mach dich mit den Plattformen vertraut, indem du Charts und Templates aufbaust und Hotkeys, Locations und Farben einrichtest.",
    todos: [
      "Plattform einrichten und einen ersten Testrade absetzen – Executions üben, Hotkeys, Locations und Farben einrichten",
    ],
    resources: [
      { label: "Software & Downloads", url: "https://ausbildungswelt.traivend.com/sonstiges/software" },
    ],
  },
  // ----- Vorbereitung Live-Markt (Phase 5–6) -----
  {
    id: "phase-5",
    number: 5,
    title: "Management",
    category: "vorbereitung",
    theory: [
      {
        group: "Management",
        modules: [
          "Trademanagement",
          "Risikomanagement",
          "Intraday Management",
          "Scalping Management",
        ],
      },
    ],
    todos: [],
    resources: [
      { label: "Risikoplan", url: "https://ausbildungswelt.traivend.com/sonstiges/risikoplan" },
    ],
  },
  {
    id: "phase-6",
    number: 6,
    title: "Orderflow + Fortgeschrittenes Fundament",
    category: "vorbereitung",
    theory: [
      {
        group: "Orderflow",
        modules: [
          "FPC-Grundlagen",
          "Grundlagen vom Orderflow",
          "Algos",
          "Auktionsqualität und -geschwindigkeit",
          "FPC (fortgeschritten)",
          "Delta/Cum-Delta",
          "Price Action",
          "Liquidität (Spoofing/Flipping)",
          "Korrelation",
          "Anomalien",
          "Indikatoren",
          "Erweiterte Marktmechanismen (fortgeschritten)",
        ],
      },
      {
        group: "Fortgeschrittenes Fundament",
        modules: [
          "Marktcharakteristiken und Logiken",
          "Die entscheidenden Kernfaktoren",
          "Was ist ein Trading-Setup?",
          "Orderflow Workshop",
        ],
      },
    ],
    todos: [],
  },
  // ----- Findung der Edge (Phase 7–11) -----
  {
    id: "phase-7a",
    number: 7,
    letter: "a",
    title: "Scalping Handelsansätze",
    category: "edge",
    theory: [
      {
        group: "Scalping",
        modules: ["Scalping (Strategien & Setups)"],
      },
    ],
    todos: [],
  },
  {
    id: "phase-7b",
    number: 7,
    letter: "b",
    title: "Intraday Handelsansätze",
    category: "edge",
    theory: [
      {
        group: "Intraday",
        modules: ["Intraday (Strategien)"],
      },
    ],
    todos: [],
  },
  {
    id: "phase-7c",
    number: 7,
    letter: "c",
    title: "Live-Markt-Analyse",
    category: "edge",
    theory: [
      {
        group: "Live-Markt-Analyse",
        modules: ["Live-Markt-Analyse"],
      },
      {
        group: "Journaling",
        modules: ["TradeTracer – Video-Lektion"],
      },
    ],
    todos: [],
  },
  {
    id: "phase-8",
    number: 8,
    title: "Edge-Schmiede + Tradingplan",
    category: "edge",
    theory: [
      {
        group: "Edge-Schmiede",
        modules: ["Edge-Schmiede"],
      },
    ],
    todos: [],
  },
  {
    id: "phase-9",
    number: 9,
    title: "Trading-Psychologie",
    category: "edge",
    theory: [
      {
        group: "Psychologie",
        modules: [
          "Die Tradingpsychologie (Kaan)",
          "Die Tradingpsychologie (Alex)",
          "Wake-Up-Calls",
          "Overtrading Webinar",
        ],
      },
    ],
    todos: [],
  },
  {
    id: "phase-10a",
    number: 10,
    letter: "a",
    title: "Umsetzung im Eigenkapital",
    category: "edge",
    theory: [
      {
        group: "Umsetzung im Eigenkapital",
        modules: ["Eigenkapital"],
      },
    ],
    todos: [],
    resources: [
      { label: "Eigenkapital-Übersicht", url: "https://ausbildungswelt.traivend.com/sonstiges/eigenkapital" },
    ],
  },
  {
    id: "phase-10b",
    number: 10,
    letter: "b",
    title: "Umsetzung im Fremdkapital",
    category: "edge",
    theory: [
      {
        group: "Umsetzung im Fremdkapital",
        modules: ["Fremdkapital"],
      },
    ],
    todos: [],
    resources: [
      { label: "Fremdkapital-Übersicht", url: "https://ausbildungswelt.traivend.com/sonstiges/fremdkapital" },
      { label: "Consistency-Rechner", url: "https://ausbildungswelt.traivend.com/sonstiges/consistency-calculator" },
    ],
  },
  {
    id: "phase-11",
    number: 11,
    title: "Die Skalierung",
    category: "edge",
    theory: [
      {
        group: "Die Skalierung",
        modules: ["Die Skalierung"],
      },
    ],
    todos: [],
  },
  // ----- Finale Phase (Phase 12) -----
  {
    id: "phase-12",
    number: 12,
    title: "Researchwelt",
    category: "finale",
    theory: finaleSection.theory,
    todos: [],
    resources: [
      { label: "Bookmap-Replay-Dateien", url: "https://www.dropbox.com/scl/fo/x49gxm4jumpkrab6reaf5/APSpxi6QWsAjP5Iu7yCuZUc?rlkey=thx2nbhyzb1qo53x8p6s4b2kf&e=3&dl=0" },
    ],
  },
];

export const buddyNote: string =
  "Trag deinen Trading-Stil ein, und wir matchen dich automatisch im Hintergrund mit 2–3 Tradern, die genauso ticken wie du – gleicher Markt, gleicher übergeordneter Ansatz und ähnliche Handelszeiten. So entsteht ein Austausch auf Augenhöhe, der gerade am Anfang einer Trader-Laufbahn sehr wertvoll ist.";
