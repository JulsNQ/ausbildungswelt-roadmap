// Daten-Contract für die Traivend-Ausbildungswelt-Roadmap.
// Inhaltlich treu aus data/leitfaden.txt übernommen (HAUPT-Version Phase 1–10
// + Research/Abschluss/Buddy-Gruppe). Notizen-Abschnitte (Entwurf,
// Persönlichkeitstest-Skizzen, "Was würde ich ändern") wurden bewusst ignoriert.

export interface TheoryGroup {
  group: string;
  modules: string[];
  lessonCount?: number;
  durationLabel?: string;
}

export interface PhaseResource {
  label: string;
  url: string;
  note?: string;
}

export interface LeitfadenPhase {
  id: string;
  number: number;
  title: string;
  goal?: string;
  theory: TheoryGroup[];
  practiceIntro: string;
  practiceLists?: { heading: string; items: string[] }[];
  todos: string[];
  resources?: PhaseResource[];
}

export const leitfadenIntro: string =
  "Der Leitfaden für die Traivend-Ausbildungswelt ist so aufgebaut, dass du in jeder Phase genau weißt, welches Video als Nächstes dran ist und welche Aufgaben anschließend folgen. Wegen des großen Umfangs solltest du die Inhalte nicht auf einmal konsumieren – stattdessen wechseln sich Theorie- und Praxisphasen bewusst ab, damit du Gelerntes direkt anwendest. Jede Phase besteht aus einem Video-Block und einem darauf aufbauenden Aufgaben-Block. Schau die Videos jeweils zweimal durch: im ersten Durchgang nur für das Verständnis, im zweiten Durchgang machst du ergänzende Notizen – erst danach bearbeitest du die Aufgaben. Schließe ein Thema erst ab, wenn du es wirklich verstanden hast. Offene Fragen analysierst du zuerst eigenständig, bevor du sie im Discord stellst – genau dieser eigene Lösungsprozess ist ein wesentlicher Teil des Lerneffekts. Der Ablauf ist in jeder Phase gleich: erst die Videos, dann die praktische Umsetzung – und wenn dir dabei etwas unklar ist, springst du jederzeit ins passende Modul zurück, bevor du weitermachst.";

export const phases: LeitfadenPhase[] = [
  {
    id: "phase-1",
    number: 1,
    title: "Grundlagen & Bias",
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
      {
        group: "Analyse",
        modules: ["Grundlagen-Analyse", "Bias", "Spielfeldanalyse"],
        lessonCount: 689,
        durationLabel: "49h 34min",
      },
    ],
    practiceIntro:
      "Sobald ein grundlegendes Marktverständnis aufgebaut ist, beginnt das strukturierte Bias- und Analyse-Training. Du strukturierst die Bias zuerst selbst – mit einer Mindmap (am besten in Miro) und einer Beschreibung aus dem Kopf. Anschließend arbeitest du die vorgegebenen Bias-Analysen durch: Du suchst dir dabei bewusst keine eigenen Tage heraus, sondern nutzt die vorgegebenen Beispiel-Tage und gleichst deine Ergebnisse mit den Musterlösungen (je NQ und ES) ab.",
    todos: [
      "Eine Mindmap über die Bias erstellen",
      "Die Bias einmal komplett aus dem Kopf beschreiben/erklären (in eigenen Worten)",
      "4 Bias-Analysen gemäß Workbook erstellen – mit Beschreibung, Interpretation, Bias-Einschätzung und eingezeichneter Location (2x NQ, 2x ES)",
    ],
    resources: [{ label: "Miro – für die Mindmap", url: "https://miro.com" }],
  },
  {
    id: "phase-2",
    number: 2,
    title: "Technische Infrastruktur & Plattform-Setup",
    theory: [
      {
        group: "Einstieg ins Trading",
        modules: ["Technische Grundlagen", "Technische Basis", "Datenfeed", "Plattformen"],
      },
    ],
    practiceIntro:
      "Installiere und konfiguriere deine bevorzugten Trading-Plattformen. Für den Beginn reicht entweder Atas oder TradingView. Achte bei TradingView darauf, dass du Replay (Balkenwiedergabe) hast – dafür brauchst du mindestens das Essential-Paket; in Atas ist das automatisch enthalten. Bookmap kannst du zunächst über den Discord-Stream nutzen, ein Monats-Abo lohnt sich aber für spätere Übungen. Stelle außerdem sicher, dass dein Datenfeed sauber läuft, damit du für die Beobachtungsphase bereit bist. Mach dich mit den Plattformen vertraut, indem du Charts und Templates aufbaust und Hotkeys, Locations und Farben einrichtest.",
    todos: [
      "Plattform einrichten und einen ersten Testrade absetzen – Executions üben, Hotkeys, Locations und Farben einrichten",
    ],
  },
  {
    id: "phase-3",
    number: 3,
    title: "Orderflow und erste Marktbeobachtung",
    theory: [
      {
        group: "Vorbereitung Live-Markt – Management",
        modules: [
          "Trademanagement",
          "Risikomanagement",
          "Intraday Management",
          "Scalping Management",
        ],
      },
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
    ],
    practiceIntro:
      "Nachdem die Grundlagen erarbeitet wurden, folgt die wichtigste Phase der Ausbildung: das reine Marktverständnis. Beobachte die Märkte für mindestens zwei Wochen täglich etwa 60–90 Minuten. Bevorzugte Zeit ist 15–18 Uhr (US-Opening), aber auch EU-Opening (9–11 Uhr) oder die Abend-Session (19–21:30 Uhr) sind je nach Präferenz möglich. Dabei werden bewusst keine Trades ausgeführt – Ziel ist nur, ein Gefühl für den Markt zu entwickeln und Marktverhalten lesen zu lernen. Auffällige Situationen dokumentierst du per Screenshot und beschreibst sie ausführlich. In Woche 1 (5 Handelstage) beschränkt sich die Analyse auf reine Price Action in Atas oder TradingView (ggf. mit FPC, der aktuell nur in Atas möglich ist). In Woche 2 (5 Handelstage) wiederholst du denselben Prozess in Bookmap.",
    practiceLists: [
      {
        heading: "Empfohlenes Chart-Setup:",
        items: [
          "ES: FPC im M5-Chart, M15-Chart",
          "NQ: M1 oder 900er Tickchart, M15-Chart",
        ],
      },
      {
        heading: "Woche 1 – darauf achten (Price Action / FPC):",
        items: [
          "Trend- und Balancephasen",
          "Auktionsqualität",
          "Konsolidierungen",
          "Akkumulationen und Distributionen",
          "Exhaustions",
          "Fakeouts",
          "Stopruns",
          "Divergenzen",
          "Cluster (FPC)",
          "Big Trades (FPC)",
          "Stacked Imbalances (FPC)",
          "Velocity",
        ],
      },
      {
        heading: "Woche 2 – in Bookmap zusätzlich:",
        items: [
          "Liquidität (Spoofing & Flipping, langfristige LQ, LQ-Blocks, offene LQ-Zonen)",
          "Velocity",
          "Korrelation",
          "Stopruns",
          "Fakeouts",
          "Cum Delta",
        ],
      },
    ],
    todos: [
      "Woche 1: 3 Beispiele im ES im FPC erstellen",
      "Woche 1: 3 Beispiele im NQ im M1-Chart erstellen",
      "Woche 2: 3 Beispiele im ES in Bookmap erstellen",
      "Woche 2: 3 Beispiele im NQ in Bookmap erstellen",
    ],
  },
  {
    id: "phase-4",
    number: 4,
    title: "Fortgeschrittenes Bias-Training",
    theory: [
      {
        group: "Vorbereitung Live-Markt – Fortgeschrittenes Fundament",
        modules: [
          "Marktcharakteristiken und Logiken",
          "Die entscheidenden Kernfaktoren",
          "Was ist ein Trading-Setup?",
          "Orderflow Workshop",
        ],
      },
    ],
    practiceIntro:
      "Gehe in die Charts (M5-Chart im ES ohne FPC, M1-Chart im NQ) und achte bewusst auf die folgenden Marktcharakteristika. Zu jeder Charakteristik suchst du zehn Handelssituationen per Screenshot heraus und hältst die wichtigsten Auffälligkeiten fest. Frage dich dabei u.a.: Woran erkennt man, dass es eine Konsolidierung, Akkumulation etc. war? Macht es Sinn, dass der Markt hier konsolidiert/akkumuliert (ja/nein mit Begründung)? Hätte man die Situation auch traden können (ja/nein mit Begründung)? Zur Orientierung findest du je Charakteristik ein Muster-Beispiel (NQ & ES), an dem du dich beim Format orientieren kannst.",
    practiceLists: [
      {
        heading: "Marktcharakteristika (je 10 Situationen):",
        items: [
          "Konsolidierung",
          "Akkumulation",
          "Distribution",
          "Exhaustion",
          "Fakeouts von markanten Strukturpunkten",
        ],
      },
    ],
    todos: [
      "Jeweils ein Beispiel im NQ & ES zu jeder Marktcharakteristik erstellen (als Orientierung, wie die Aufgabe aussehen soll)",
    ],
  },
  {
    id: "phase-5",
    number: 5,
    title: "Handelsansätze im Research",
    theory: [
      {
        group: "Findung der Edge – Handelsansätze",
        modules: ["Scalping (Strategien & Setups)", "Intraday (Strategien)"],
      },
    ],
    practiceIntro:
      "Darauf aufbauend beginnt das eigentliche Strategie-Research. Für jeden Handelsansatz sammelst du zehn hochwertige Praxisbeispiele per Screenshot – sowohl Gewinner als auch Verlierer. Dokumentiere dabei vorherigen Handelsverlauf, Marktsituation, Location, Entry, Stop-Loss und Take-Profit. Entscheide dich zunächst entweder für die Strategien aus dem Scalping oder aus dem Intraday-Handel; gerne auch beides, um ein Gefühl für deine spätere Ausrichtung zu bekommen. Für die Dokumentation der Scalping-Ansätze ist Bookmap sehr zu empfehlen (mind. ein Monats-Abo lohnt sich) – fürs Intraday-Research reicht der Kerzenchart. Zur Orientierung gibt es je Ansatz ein Muster-Beispiel (NQ & ES).",
    practiceLists: [
      {
        heading: "Pro Beispiel zusätzlich beschreiben:",
        items: [
          "Was sprach für den Trade?",
          "Was sprach gegen den Trade?",
          "Warum war die Location gut oder schlecht?",
          "Wie war die Marktstruktur?",
          "Wie war die Auktionsqualität?",
        ],
      },
    ],
    todos: [
      "Jeweils ein Beispiel im NQ & ES zu jedem Handelsansatz erstellen – sowohl Scalping als auch Intraday (als Orientierung)",
      "Zu deinen ausgewählten Research-Tagen jeweils eine Bias-Analyse erstellen (NQ & ES) und mit dem echten Handelsverlauf abgleichen",
    ],
    resources: [
      {
        label: "Bookmap-Replay-Dateien",
        url: "#TODO-bookmap-replay",
        note: "Echten Link noch eintragen",
      },
    ],
  },
  {
    id: "phase-6",
    number: 6,
    title: "Handelsansätze am Live-Markt",
    theory: [
      {
        group: "Findung der Edge",
        modules: ["Live-Markt-Analyse"],
      },
      {
        group: "Journaling",
        modules: ["TradeTracer – Video-Lektion"],
      },
    ],
    practiceIntro:
      "Hier tradest du zu jedem Setup 4 Live-Praxisbeispiele (Replay ist auch möglich) – 2 Beispiele, in denen das Setup aufgegangen ist, und 2, in denen es nicht aufgegangen ist (4 Screenshots pro Setup). Hier besteht bereits die Möglichkeit, die Trades in TradeTracer einzupflegen.",
    practiceLists: [
      {
        heading: "Regeln:",
        items: [
          "Anwendung des Fill-or-Kill-Managements",
          "Screenshots des gesamten Workspace inkl. Markierung von Entry, SL und TP",
          "Ausführliche Beschreibung: Warum wurde der Trade gemacht? Was sprach dafür/dagegen? Wäre der Trade weitergelaufen? War der SL gut gesetzt? Verbesserungspotenziale?",
        ],
      },
    ],
    todos: [
      "Pro Handelsansatz 20 Beispiele im Research raussuchen (Gewinner und Verlierer)",
    ],
    resources: [
      {
        label: "TradeTracer-Abo (inkl. Gratismonat)",
        url: "#TODO-tradetracer",
        note: "Affiliate-/Abo-Link noch eintragen",
      },
    ],
  },
  {
    id: "phase-7",
    number: 7,
    title: "Fokusphase",
    theory: [],
    practiceIntro:
      "Welche zwei Setups aus Phase 6 haben dir am besten gefallen? Diese handelst du nun aktiv in einem Markt. Lege dir vorab feste Regeln fest, die du während des aktiven Handels einhältst, und dokumentiere jeden Trade vollständig. So entsteht eine strukturierte Arbeitsweise und die Fähigkeit, konsistent nach klaren Regeln zu handeln – und du sammelst echte Markterfahrung, auf die du beim späteren Persönlichkeitstest aufbauen kannst.",
    practiceLists: [
      {
        heading: "Orientiere dich an folgenden Parametern:",
        items: [
          "Risiko-Regeln (max. SL pro Trade)",
          "Kontraktanzahl",
          "Handelszeiten (EU-Session, US-Session, Abend-Session)",
          "Tageslimits, ab wann du den Tag beendest (Daily Win/Loss)",
          "Trade-Limits pro Handelstag bzw. pro Session",
        ],
      },
      {
        heading: "Jeder Trade wird vollständig dokumentiert, inkl.:",
        items: [
          "Charts",
          "Bookmap (abhängig von Scalping oder Intraday)",
          "Emotionen",
          "Fehlern",
          "Regelverstößen",
        ],
      },
    ],
    todos: [
      "Zwei Lieblings-Setups aus Phase 6 in einem Markt aktiv handeln",
      "Trading Plan erstellen (Vorlage aus der Ausbildungswelt nutzen) und im Handel einhalten",
      "Jeden Trade vollständig dokumentieren (Charts, Bookmap, Emotionen, Fehler, Regelverstöße)",
    ],
  },
  {
    id: "phase-8",
    number: 8,
    title: "Trader-Persönlichkeit",
    theory: [
      {
        group: "Findung der Edge",
        modules: ["Edge-Schmiede"],
      },
    ],
    practiceIntro:
      "In dieser Phase bestimmst du deine eigene Trading-Persönlichkeit. Anhand von 10–20 Fragen findest du heraus, welcher Trading-Stil am besten zu dir passt und mit welchen Tools und Chartdarstellungen du dich am wohlsten fühlst. Der Test ist in die Ausbildungswelt integriert und liefert nach dem Beantworten automatisch ein Ergebnis. Dieses ist lediglich eine Empfehlung, um Fokus zu setzen und Überforderung zu vermeiden – letztlich entscheidest du selbst über Ansatz (Scalping, Intraday oder dazwischen), Markt (NQ oder ES) und Chart-Setup (mit/ohne FPC, mit/ohne Bookmap etc.).",
    todos: [
      "Persönlichkeitstest absolvieren und Ergebnis als Empfehlung einordnen",
      "Einen Mentoren-Call buchen, um deine Ausrichtung zu besprechen (Empfehlung)",
    ],
  },
  {
    id: "phase-9",
    number: 9,
    title: "Trading-Plan erstellen",
    theory: [],
    practiceIntro:
      "Jetzt, wo dein Persönlichkeitstest und deine ersten aktiven Trades Klarheit über deine Ausrichtung geben, gießt du alles in einen verbindlichen Trading-Plan. Er legt fest, was du wann und wie handelst – von Markt und Ansatz über deine Kern-Setups und Regeln bis zu Risiko-, Zeit- und Tageslimits. Nutze die Vorlage aus der Ausbildungswelt und formuliere die Punkte so konkret, dass im Handel keine Interpretationsspielräume mehr bleiben.",
    practiceLists: [
      {
        heading: "Dein Trading-Plan enthält mindestens:",
        items: [
          "Markt (NQ oder ES)",
          "Ansatz (Scalping, Intraday oder dazwischen)",
          "Deine 1–2 Kern-Setups mit klaren Regeln",
          "Risiko pro Trade & Kontraktanzahl",
          "Handelszeiten (EU-, US- oder Abend-Session)",
          "Tageslimits (Daily Win/Loss) & Trade-Limits",
          "Routine vor, während und nach dem Handel",
        ],
      },
    ],
    todos: [
      "Erstelle deinen vollständigen Trading-Plan mit der Vorlage aus der Ausbildungswelt und halte dich im Handel konsequent daran.",
    ],
  },
  {
    id: "phase-10",
    number: 10,
    title: "Performanceaufbau und Evaluation",
    theory: [
      {
        group: "Findung der Edge",
        modules: ["Researchmodul"],
      },
      {
        group: "Psychologie",
        modules: [
          "Die Tradingpsychologie (Kaan)",
          "Die Tradingpsychologie (Alex)",
          "Wake-Up-Calls",
          "Overtrading Webinar",
        ],
      },
      {
        group: "Umsetzung ins Echtgeld",
        modules: ["Eigenkapital", "Fremdkapital", "Die Skalierung"],
      },
    ],
    practiceIntro:
      "Gemäß dem zuvor aufgestellten Tradingplan erfolgt strukturierter Demohandel. Erst wenn du eine konstante Performance-Statistik über mehrere Monate aufgebaut hast (empfohlen sind mind. 3 positive Monate), kannst du den Schritt ins EK/FK unternehmen. Jeden Trade dokumentierst du im Journal (TradeTracer) mit Screenshots von TP, Entry und SL. Dazu erstellst du Wochenreflexionen, in denen du alle Trades der Woche erneut durchgehst.",
    practiceLists: [
      {
        heading: "Wochenreflexion – diese Fragen beantworten:",
        items: [
          "Kurzer Recap der Woche",
          "Was mir diese Woche positiv aufgefallen ist (anders als sonst)",
          "Was ich noch besser machen muss",
          "Ziele für die kommende Handelswoche",
          "Meine wichtigste Erkenntnis dieser Woche",
        ],
      },
    ],
    todos: [
      "Jeden Trade im Journal (TradeTracer) dokumentieren (Screenshots mit TP, Entry, SL)",
      "Tutorials erstellen, wie man seine Trades am besten dokumentiert und in TradeTracer einpflegt",
      "Einen Mentoren-Call machen, um dein Vorgehen exakt zu besprechen (Empfehlung)",
    ],
  },
];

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

export const buddyNote: string =
  "Trag deinen Trading-Stil ein, und wir matchen dich automatisch im Hintergrund mit 2–3 Tradern, die genauso ticken wie du – gleicher Markt, gleicher übergeordneter Ansatz und ähnliche Handelszeiten. So entsteht ein Austausch auf Augenhöhe, der gerade am Anfang einer Trader-Laufbahn sehr wertvoll ist.";
