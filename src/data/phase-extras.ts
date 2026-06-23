// Beschreibende Inhalte je Phase – wortgetreu aus dem offiziellen Leitfaden-PDF
// ("Leitfaden für die Traivend-Ausbildungswelt"): "Was du lernen wirst",
// "Was du danach kannst" und die "Zusätzlichen Videos" (für alle / Mastermind).
// `misc` ("Sonstiges") nur, wenn es eine echte phasenspezifische Anmerkung gibt.

export interface ExtraVideos {
  /** Für alle Mitglieder. */
  forAll?: string[];
  /** Nur im Mastermind-Zugang. */
  mastermind?: string[];
}

export interface PhaseExtra {
  /** Was du in dieser Phase lernen wirst. */
  learn: string;
  /** Was du nach dieser Phase kannst. */
  outcome: string;
  /** Sonstiges: echte phasenspezifische Anmerkung (optional). */
  misc?: string;
  /** Zusätzliche, weiterführende Videos (kein Pflicht-Block). */
  extraVideos?: ExtraVideos;
}

// Gekeyt per phase.id (string). Quelle: offizielles Leitfaden-PDF (Stand Juni 2026).
export const phaseExtras: Record<string, PhaseExtra> = {
  "phase-1": {
    learn:
      "Du erarbeitest dir die wichtigsten Grundlagen des Tradings und entwickelst ein Verständnis dafür, wie Märkte funktionieren. Dazu gehören charttechnische Themen wie Kerzencharts, Volume Profile, Marktteilnehmer, Liquiditäten und Marktphasen sowie fundamentale Grundlagen rund um Börse, Futures und Makroökonomie.",
    outcome:
      "Du verstehst die grundlegenden Zusammenhänge an den Finanzmärkten, kannst Kursbewegungen im Kontext von Angebot und Nachfrage einordnen und verfügst über das notwendige Basiswissen, um die weiteren Ausbildungsinhalte erfolgreich aufzubauen.",
    extraVideos: {
      forAll: [
        "Makrochart von Alex",
        "Allgemeinwissen an der Börse mit Thomas Renner",
        "MAKROÖKONOMIE WORKSHOP – TEIL 1",
        "MAKROÖKONOMIE WORKSHOP – TEIL 2",
      ],
    },
  },
  "phase-2": {
    learn:
      "Du lernst, einzelne Marktinformationen richtig zu verstehen und zu interpretieren. Dabei entwickelst du ein Verständnis dafür, wie Kursbewegungen entstehen, welche Informationen verschiedene Analysewerkzeuge liefern und wie du den Markt aus unterschiedlichen Blickwinkeln betrachten kannst.",
    outcome:
      "Du kannst Preisbewegungen, Volumen, Marktstrukturen und fundamentale Einflüsse eigenständig analysieren und deren Bedeutung für den Markt einschätzen. Dadurch schaffst du die fachliche Grundlage für die spätere Entwicklung einer fundierten Markterwartung.",
    extraVideos: {
      forAll: ["Die Grundlogik des Marktes – Das Fundament jeder Analyse"],
    },
  },
  "phase-3": {
    learn:
      "Du lernst, die verschiedenen Marktinformationen systematisch miteinander zu verknüpfen und daraus eine objektive Markterwartung abzuleiten. Dabei entwickelst du einen strukturierten Analyseprozess, mit dem du relevante Faktoren gewichten, Wahrscheinlichkeiten bewerten und das aktuelle Marktumfeld einordnen kannst.",
    outcome:
      "Du kannst vor Handelsbeginn eine fundierte Bias-Analyse erstellen, das aktuelle Spielfeld bewerten und klare Erwartungen für den Handelstag formulieren. Dadurch handelst du nicht mehr einzelne Signale, sondern triffst Entscheidungen auf Basis eines strukturierten Gesamtbildes des Marktes.",
    extraVideos: {
      mastermind: [
        "FAQ vom 13.05.2026 (Locations und Handelsbewertungen)",
        "FAQ Aufzeichnung 09. September (Thema Konsolidierungen)",
        "FAQ Aufzeichnung 13. Mai 2025 (Thema: Marktcharakteristiken Research)",
        "FAQ Aufzeichnung 20. Mai 2025 (Thema: Marktcharakteristiken Research Part 2)",
      ],
    },
  },
  "phase-4": {
    learn:
      "Du richtest deine technische Handelsumgebung ein und lernst die wichtigsten Werkzeuge kennen, die du für Analyse, Beobachtung und späteres Trading benötigst. Dabei stellst du sicher, dass Plattformen, Datenfeeds und Software korrekt konfiguriert sind und zuverlässig funktionieren.",
    outcome:
      "Du verfügst über eine vollständig eingerichtete Trading-Umgebung und kannst Marktdaten fehlerfrei analysieren, Replay-Funktionen nutzen und die kommenden Praxisphasen ohne technische Hindernisse absolvieren. Dadurch schaffst du die Voraussetzung für effizientes und professionelles Arbeiten am Markt.",
    extraVideos: {
      forAll: [
        "Rithmic Trader Pro – Daily Loss Limit einstellen",
        "Rithmic Trader Pro – Positionen schließen",
        "Datenfeed verbinden",
        "Hardware Workshop mit Darwin",
      ],
    },
  },
  "phase-5": {
    learn:
      "Du lernst, wie du Risiken kontrollierst, Positionen professionell verwaltest und Handelsentscheidungen während eines laufenden Trades strukturiert triffst. Dabei entwickelst du klare Regeln für den Umgang mit Gewinnen, Verlusten und unterschiedlichen Marktsituationen.",
    outcome:
      "Du kannst Trades kontrolliert und regelbasiert managen, dein Risiko konsequent begrenzen und emotionale Fehlentscheidungen reduzieren. Dadurch schaffst du die Grundlage für langfristig konstantes und reproduzierbares Trading.",
    extraVideos: {
      forAll: [
        "Aktives Management meistern – Part 1",
        "Aktives Management meistern – Part 2",
        "Performance boosten – Risikomanagement, SL Setzung – Part 4",
        "Management Tipps",
        "RISIKOMANAGEMENT Webinar",
        "FAQ Aufzeichnung vom 03.02.2026 (Erwartungshaltung, Management)",
      ],
    },
  },
  "phase-6": {
    learn:
      "Du tauchst tiefer in die tatsächlichen Abläufe hinter den Kursbewegungen ein und lernst, das Verhalten großer Marktteilnehmer sowie die zugrunde liegenden Marktmechanismen zu verstehen. Dabei verknüpfst du Orderflow, Liquidität, Marktlogiken und fundamentale Einflüsse zu einem umfassenden Verständnis der Preisbildung.",
    outcome:
      "Du kannst erkennen, warum sich Märkte bewegen, welche Akteure dahinterstehen und welche Informationen tatsächlich relevant sind. Dadurch bist du in der Lage, hochwertige Handelsgelegenheiten zu identifizieren und Marktbewegungen deutlich präziser zu interpretieren als mit einer reinen Chartanalyse.",
    extraVideos: {
      forAll: [
        "Tradeklassifizierungen – filtere um endlich voranzukommen!",
        "FAQ Aufzeichnung vom 09. Dezember (4 Kernfaktoren meines Handels)",
      ],
      mastermind: [
        "FAQ Aufzeichnung vom 05. Mai 2026 (Akkumulationen, Distributionen & Exhaustions, Starke Hochs und Tiefs, ATR & Research)",
        "FAQ vom 14. April 2026 (Range, Trend und Orderflowphasen)",
      ],
    },
  },
  "phase-7a": {
    learn:
      "Du lernst, kurzfristige Handelsgelegenheiten auf Basis von Orderflow, Liquidität und dem Verhalten der Marktteilnehmer zu identifizieren. Dabei liegt der Fokus auf präzisem Timing und der Interpretation von Echtzeit-Marktdaten.",
    outcome:
      "Du kannst kurzfristige Setups eigenständig erkennen, schnelle Marktbewegungen bewerten und Trades mit einem klaren Verständnis der aktuellen Marktaktivität umsetzen.",
    misc: "Für das Scalping-Research lohnt sich ein Bookmap-Monats-Abo.",
    extraVideos: {
      forAll: [
        "Bookmap – Wie erkenne ich Stopruns?",
        "Fakes in Bookmap besser antizipieren",
        "Liquidität – so interpretierst du Magnetpunkte und Blockaden",
        "Starke/schwache Hochs und Tiefs für die Struktur nutzen",
      ],
      mastermind: [
        "FAQ Aufzeichnung 15. April 2025 (Thema: Bookmap Research)",
        "FAQ Aufzeichnung 14. Januar 2025 (Thema: Liquiditäten in Bookmap, Tipps fürs Management, Locationfindung und Interpretation)",
      ],
    },
  },
  "phase-7b": {
    learn:
      "Du lernst, größere Bewegungen innerhalb eines Handelstages zu analysieren und anhand von Marktstruktur, Ineffizienzen und relevanten Preiszonen Handelsideen zu entwickeln. Der Fokus liegt dabei stärker auf Kontext, Geduld und dem Verständnis übergeordneter Marktbewegungen.",
    outcome:
      "Du kannst Intraday-Setups systematisch identifizieren, hochwertige Einstiegsbereiche bestimmen und Marktbewegungen über längere Zeiträume hinweg strukturiert handeln.",
    extraVideos: {
      forAll: [
        "Part 3 – Marktverständnis Beispiele vom Smart Money Concept",
        "Part 5 – Marktverständnis Beispiele Order Blocks",
        "Part 6 – Marktverständnis Beispiele Fair Value Gaps",
        "Praxisbeispiele Teil 1",
        "Praxisbeispiele Teil 2",
        "Praxisbeispiele Teil 3",
      ],
    },
  },
  "phase-7c": {
    learn:
      "Du beobachtest, wie die Inhalte der Ausbildung in realen Marktsituationen angewendet werden, und lernst, Analyse, Bias, Setup-Auswahl und Trade-Management zu einem vollständigen Handelsprozess zusammenzuführen.",
    outcome:
      "Du verstehst, wie die einzelnen Ausbildungsinhalte im Zusammenspiel angewendet werden und kannst nachvollziehen, wie professionelle Handelsentscheidungen im Live-Markt entstehen. Je nach gewähltem Schwerpunkt vertiefst du dabei entweder den Scalping- oder den Intraday-Ansatz.",
    extraVideos: {
      forAll: [
        "Livetrading vom 19.05.2026 (Kaan)",
        "Livetrading vom 22. April 2026 (Alex)",
        "Livetrading vom 05. März 2026 (Kian)",
      ],
    },
  },
  "phase-8": {
    learn:
      "Du setzt dich intensiv mit deiner eigenen Trading-Persönlichkeit auseinander und entwickelst einen Handelsansatz, der zu deinen Stärken, Vorlieben und Zielen passt. Anschließend überführst du dieses Wissen in einen individuellen Tradingplan mit klaren Regeln, Prozessen und Entscheidungsgrundlagen.",
    outcome:
      "Du verfügst über eine klar definierte persönliche Edge und einen strukturierten Tradingplan als Grundlage für dein Handeln. Dadurch triffst du Entscheidungen nicht mehr spontan oder emotional, sondern auf Basis eines Regelwerks, das zu deiner Persönlichkeit und deinem Handelsstil passt.",
    extraVideos: {
      forAll: [
        "Edge Findung – Coaches in der Ausbildungswelt",
        "Trading EDGE – so findest du deine!",
        "Das Profitabilitätsdreieck",
        "Performance boosten – Der Tradingplan – Part 5",
        "Tradingjournal – Die Nachbereitung",
      ],
    },
  },
  "phase-9": {
    learn:
      "Du beschäftigst dich mit den mentalen und emotionalen Herausforderungen des Tradings und lernst, wie Gedanken, Emotionen und Verhaltensmuster deine Entscheidungen beeinflussen. Dabei entwickelst du Strategien, um Disziplin, Selbstvertrauen und emotionale Stabilität aufzubauen.",
    outcome:
      "Du erkennst psychologische Stolpersteine frühzeitig und kannst auch unter Druck regelkonforme Entscheidungen treffen. Dadurch schaffst du die mentale Grundlage für eine langfristig konstante Trading-Performance.",
    extraVideos: {
      forAll: [
        "Mindset – Der Weg des Traders",
        "Mindset – DEINE AUFGABE – JETZT!!!",
        "Psychologie Webinar mit Stanislav Schweizer",
      ],
      mastermind: ["FAQ Aufzeichnung vom 10. Juli 2024 (Thema: Mindset Call)"],
    },
  },
  "phase-10a": {
    learn:
      "Du überträgst deinen Handelsansatz erstmals in den Echtgeldmarkt und lernst, mit den zusätzlichen emotionalen Herausforderungen realer Gewinne und Verluste umzugehen.",
    outcome:
      "Du kannst deinen Tradingplan unter realen Marktbedingungen umsetzen und sammelst praktische Erfahrung im Umgang mit echtem Risiko und realen Konsequenzen.",
  },
  "phase-10b": {
    learn:
      "Du lernst, die Anforderungen und Rahmenbedingungen von Fremdkapitalprogrammen zu erfüllen und deinen Handelsansatz innerhalb vorgegebener Risikogrenzen umzusetzen.",
    outcome:
      "Du bist in der Lage, Fremdkapital strukturiert zu handeln und die erforderliche Konstanz sowie Risikodisziplin für den erfolgreichen Umgang mit externem Kapital nachzuweisen.",
    extraVideos: {
      forAll: [
        "Fremdkapital Crashkurs",
        "Wie baut man am besten sein FK Konto auf?",
      ],
    },
  },
  "phase-11": {
    learn:
      "Du lernst, wie du deine Positionsgrößen und dein Kapital schrittweise erhöhst, ohne dabei deine Prozesse, Disziplin oder Risikokontrolle zu verlieren.",
    outcome:
      "Du kannst deine Trading-Aktivität kontrolliert skalieren und Wachstum erzielen, ohne die Stabilität deines Handelsansatzes zu gefährden.",
    extraVideos: {
      forAll: ["Möglichkeiten zum Nachskalieren beim Trade vom 13.02.2025 (Kian)"],
    },
  },
  "phase-12": {
    learn:
      "Du festigst dein bestehendes Wissen durch gezielte Marktbeobachtung, eigenständige Analysen und praktische Wiederholungen. Gleichzeitig sammelst du zusätzliche Markterfahrung und vertiefst die verschiedenen Bestandteile deines Handelsansatzes.",
    outcome:
      "Du entwickelst ein tieferes Marktverständnis, stärkst deine Routinen und beschleunigst deinen Lernprozess durch kontinuierliche Praxis. Dadurch baust du die Erfahrung auf, die notwendig ist, um langfristig sicher und selbstständig am Markt zu agieren.",
    extraVideos: {
      forAll: ["Research im Bookmap Replaymodus"],
      mastermind: [
        "FAQ Aufzeichnung vom 02. Juni 2026 (Bias Einstiege Research+Bookmap)",
        "FAQ Aufzeichnung vom 19. Mai 2026 (Bias Einstiege Research)",
        "FAQ Aufzeichnung 02. April 2026 (Handelsverlaufresearch & Konsolidierungen)",
        "FAQ Aufzeichnung vom 18. November 2025 (Bias Research)",
      ],
    },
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
  /** Gehört zur höchsten Stufe „Excellence Mastermind“ (eigene Sektion). */
  excellence?: boolean;
}

export const mastermindOffers: MastermindOffer[] = [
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
