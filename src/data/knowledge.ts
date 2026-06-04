// Wissensbasis der Ausbildungswelt: Glossar (Fachbegriffe) und FAQ (Anfängerfragen).
// Deutschsprachig, abgestimmt auf das Curriculum (Orderflow, BIAS, SMC, Analyse).

import type { FaqEntry, GlossaryEntry } from "@/types";

// ---------------------------------------------------------------------------
// Glossar
// ---------------------------------------------------------------------------
export const glossary: GlossaryEntry[] = [
  {
    term: "Orderflow",
    definition:
      "Die Gesamtheit aller Kauf- und Verkaufsaktivitäten am Markt – Limit- und Market-Orders, ihre Geschwindigkeit sowie Veränderung und Stornierung. Kern von Kaans Scalping-Ansatz: Wer den Orderflow liest, sieht, wer aktuell dominiert.",
    related: ["Delta/CumDelta", "Liquidität", "Footprint-Chart", "Bookmap", "Velocity"],
  },
  {
    term: "Footprint-Chart",
    definition:
      "Chartdarstellung, die je Preisniveau das gehandelte Volumen auf Bid- und Ask-Seite zeigt. Macht Absorptionen, Ablehnungen, Imbalances und Retests sichtbar – der 'geprintete' Orderflow.",
    related: ["Orderflow", "Imbalance", "Absorption", "Volumenprofil", "ATAS"],
  },
  {
    term: "Delta/CumDelta",
    definition:
      "Delta = Differenz aus aggressiven Käufen und Verkäufen (nur Market-Orders). CumDelta = kumuliertes Delta. Divergenz zwischen Preis und CumDelta deutet auf Absorption hin (z. B. steigender Preis bei fallendem CumDelta).",
    related: ["Orderflow", "Absorption", "Footprint-Chart", "Divergenz"],
  },
  {
    term: "Imbalance",
    definition:
      "Ungleichgewicht zwischen Bid- und Ask-Volumen auf benachbarten Preisen im Footprint. Zeigt aggressive Dominanz einer Seite und damit potenzielle Fortsetzungsrichtung.",
    related: ["Stacked Imbalance", "Footprint-Chart", "Orderflow", "FVG"],
  },
  {
    term: "Stacked Imbalance",
    definition:
      "Mehrere Imbalances übereinander (i. d. R. ab 3x Volumen über 3 diagonale Preise). Starkes Zeichen für aggressives, einseitiges Interesse und oft eine relevante Zone.",
    related: ["Imbalance", "Footprint-Chart", "Orderflow"],
  },
  {
    term: "Absorption",
    definition:
      "Aggressive Market-Orders treffen auf passive Limit-Orders, ohne dass der Preis nennenswert weiterläuft – die Bewegung wird 'absorbiert'. Häufig vor Umkehrungen; im Setup zentral.",
    related: ["Orderflow", "Delta/CumDelta", "Liquidität", "Bookmap"],
  },
  {
    term: "VWAP",
    definition:
      "Volume Weighted Average Price – der volumengewichtete Durchschnittspreis. Dient als dynamischer 'fairer Wert' und Mean-Reversion-Referenz für Bias, Einstiege und Ziele.",
    related: ["Volumenprofil", "Mean Reversion", "Indikatoren"],
  },
  {
    term: "Liquidität",
    definition:
      "Verfügbare Kauf-/Verkaufsorders im Markt (sichtbar und unsichtbar), inkl. Buy- und Sell-Stops. Smart Money 'jagt' Liquidität über Hochs/Tiefs (Liquidity Runs), um Positionen zu füllen.",
    related: ["Spoofing", "Smart Money Concept", "Orderflow", "Bookmap"],
  },
  {
    term: "Spoofing",
    definition:
      "Platzieren großer Orders ohne Ausführungsabsicht, um andere Marktteilnehmer zu täuschen, und kurzfristiges Zurückziehen. Im Orderbuch/Bookmap als plötzlich verschwindende Liquidität sichtbar.",
    related: ["Liquidität", "Bookmap", "Orderflow"],
  },
  {
    term: "FVG",
    definition:
      "Fair Value Gap – eine 3-Kerzen-Lücke (Imbalance) im Preis, in der eine Seite so aggressiv handelte, dass ein 'fairer Wert' übersprungen wurde. Wird oft als Ziel oder Einstiegszone genutzt.",
    related: ["iFVG", "Imbalance", "Smart Money Concept", "Orderblock"],
  },
  {
    term: "iFVG",
    definition:
      "Inverted Fair Value Gap – eine FVG, die durchbrochen und damit invertiert wurde und nun in die Gegenrichtung als Unterstützungs-/Widerstandszone wirkt.",
    related: ["FVG", "Smart Money Concept"],
  },
  {
    term: "Orderblock",
    definition:
      "Letzte gegenläufige Kerze vor einem impulsiven Strukturbruch – institutionelle Einstiegszone (Point of Interest), an der Smart Money positioniert hat.",
    related: ["Breakerblock", "FVG", "Smart Money Concept", "Liquidität"],
  },
  {
    term: "Breakerblock",
    definition:
      "Ein invalidierter Orderblock: Nach einem Strukturbruch in die Gegenrichtung fungiert die Zone als neuer Support/Resistance und liefert Retest-Einstiege.",
    related: ["Orderblock", "Smart Money Concept", "SMC"],
  },
  {
    term: "SMT",
    definition:
      "Smart Money Technique / SMT-Divergenz: Vergleich korrelierter Märkte (z. B. NQ vs. ES). Macht das eine ein neues Hoch/Tief und das andere nicht, deutet das auf Smart-Money-Aktivität hin.",
    related: ["Smart Money Concept", "Divergenz", "Korrelation"],
  },
  {
    term: "Smart Money Concept",
    definition:
      "Handelsansatz, der den Markt aus Sicht institutioneller Akteure liest: Liquidität, Strukturbrüche (BOS/CHoCH), Orderblöcke und FVGs. Basis von Dominiks Edge und der Intraday-Welt.",
    related: ["Orderblock", "FVG", "Liquidität", "SMT", "Bias"],
  },
  {
    term: "Bias",
    definition:
      "Die tägliche erwartete Handelsrichtung (Long, Seitwärts oder Short), abgeleitet aus Struktur, Volumen, Sessions, Kontext und Charakteristiken. Das 'WIE wir handeln' – Herzstück der Ausbildung.",
    related: ["Spielfeldanalyse", "Bias-Charakteristik", "Kontext", "Auktionsqualität"],
  },
  {
    term: "Bias-Charakteristik",
    definition:
      "Wiederkehrendes, richtungsneutrales Verhaltensmuster des Marktes (keine Kerzenmuster). Auf ihrer Basis wird die Bias gesetzt, bestätigt, validiert, invalidiert oder geswitcht – das Playbook der BIAS Mastery.",
    related: ["Bias", "Exhaustion", "Fakeout", "Inside Day"],
  },
  {
    term: "Spielfeldanalyse",
    definition:
      "Die übergeordnete Wochenanalyse ('WO wir spielen'): größere Zonen und Rahmen, meist sonntags erstellt. Ergänzt die tägliche Bias, ist aber nicht zwingend für Profitabilität.",
    related: ["Bias", "Key Level", "Tagesrange"],
  },
  {
    term: "CRV",
    definition:
      "Chance-Risiko-Verhältnis – Verhältnis aus erwartetem Gewinn zu eingegangenem Risiko (z. B. CRV 3 = dreifaches Risiko als Ziel). Als Multiplikator des Risikos und Maß der Trade-Qualität verstanden.",
    related: ["Risikomanagement", "Erwartungswert", "Take Profit"],
  },
  {
    term: "ATR",
    definition:
      "Average True Range – durchschnittliche Tagesspanne als Maß der Volatilität. Liefert ein realistisches Tageslauf-Limit und ist Rahmen für die tägliche Bias.",
    related: ["Tagesrange", "Volatilität", "Inside Day", "Outside Day"],
  },
  {
    term: "Tagesrange",
    definition:
      "Die Spanne der Tagesbewegung. Über die ATR wird abgeschätzt, wie viel Bewegung realistisch ist und ob Fortsetzung oder Korrektur wahrscheinlicher ist (Inside vs. Outside Day).",
    related: ["ATR", "Inside Day", "Outside Day", "Bias"],
  },
  {
    term: "Marktphasen",
    definition:
      "Die zwei Grundzustände des Marktes: Trendphasen (Ungleichgewicht, eine Seite dominiert) und Rangephasen (Gleichgewicht, Preisakzeptanz/Liquiditätssammlung). Fundament jeder Analyse.",
    related: ["Marktzyklen", "Auktionsqualität", "Bias"],
  },
  {
    term: "Marktzyklen",
    definition:
      "Wiederkehrende Verhaltensmuster nach dem AMDC-Schema: Akkumulation, Manipulation, Distribution, Konsolidierung. Vermittelt den Rhythmus des Marktes.",
    related: ["Marktphasen", "Liquidität", "Exhaustion"],
  },
  {
    term: "Handelssessions",
    definition:
      "Asia-, EU- und US-Session als globale Marktphasen mit eigener Liquidität und Volatilität. Faustregel: 'Asia baut Struktur, EU bestimmt Tendenz, US macht die endgültige Bewegung.'",
    related: ["Marktzyklen", "Liquidität", "Bias"],
  },
  {
    term: "Volumenprofil",
    definition:
      "Darstellung des gehandelten Volumens je Preisniveau (TradingView). Zeigt akzeptierte und abgelehnte Bereiche; zentrale Größen sind POC und Value Area.",
    related: ["POC", "VWAP", "Footprint-Chart", "Auktionsqualität"],
  },
  {
    term: "POC",
    definition:
      "Point of Control – das Preisniveau mit dem höchsten gehandelten Volumen im Volumenprofil. Magnet und wichtige Referenz für Akzeptanz und Bias.",
    related: ["Volumenprofil", "Value Area", "VWAP"],
  },
  {
    term: "Bookmap",
    definition:
      "Software, die Liquidität als Heatmap und ausgeführtes Volumen als Bubbles visualisiert. Macht Orderflow, Liquiditätswände, Spoofing und CumDelta sichtbar.",
    related: ["Orderflow", "Liquidität", "Spoofing", "Footprint-Chart"],
  },
  {
    term: "ATAS",
    definition:
      "Order-Flow-Trading-Plattform mit Footprint, Cluster-Charts und Volumenanalyse. Wird im Technik-Modul (~4h-Workshop) eingerichtet.",
    related: ["Footprint-Chart", "Bookmap", "Volumenprofil"],
  },
  {
    term: "Auktionsqualität",
    definition:
      "Maß dafür, wie ausgeglichen gehandelt wird: One-Way Auction (schnell, wenig Volumen, eine Seite dominiert) vs. Two-Way Auction (langsam, hohes Volumen, Käufer/Verkäufer im Einklang). Schlechte Qualität wird i. d. R. ausgeglichen.",
    related: ["Velocity", "Orderflow", "Volumenprofil", "Bias"],
  },
  {
    term: "Velocity",
    definition:
      "Auktionsgeschwindigkeit – wie schnell gehandelt wird. Geschwindigkeitsveränderungen signalisieren Charakteristikwechsel und dienen als Confirmation sowie zum Trade-Teilen.",
    related: ["Auktionsqualität", "Orderflow", "Delta/CumDelta"],
  },
  {
    term: "Exhaustion",
    definition:
      "Erschöpfung einer Bewegung: Nach aggressivem Lauf fehlt der Anschlussflow (Volatilität/Volumen sinken). Spricht gegen Fortsetzung und für Rückkehr in die Balance.",
    related: ["Bias-Charakteristik", "Marktzyklen", "Absorption"],
  },
  {
    term: "Fakeout",
    definition:
      "Scheinausbruch: Der Preis bricht eine Location/Liquidität nur kurz und kehrt sofort zurück. Häufig ein Liquiditätsabgriff (Stop-Run) – eigene Bias-Charakteristik.",
    related: ["Liquidität", "Bias-Charakteristik", "Stop Run"],
  },
  {
    term: "Inside Day",
    definition:
      "Handelstag, dessen Hoch und Tief innerhalb der Vortagesspanne liegen. Signalisiert Kompression; mehrere Inside Days erhöhen die Ausbruchswahrscheinlichkeit.",
    related: ["Outside Day", "Tagesrange", "ATR"],
  },
  {
    term: "Outside Day",
    definition:
      "Handelstag, der Vortageshoch und -tief überschreitet. Hohe Volatilität; ein Faktor > 2 erhöht die Korrekturwahrscheinlichkeit am Folgetag.",
    related: ["Inside Day", "Tagesrange", "ATR"],
  },
  {
    term: "Orderflow Mastery",
    definition:
      "Die Basis-Zugangsstufe der Ausbildung: der komplette, lebenslange Lehrplan als Aufzeichnungen in deinem Tempo – Fundament, alle vier Wege und die Finale Phase, inkl. Prüfungssystem und Travis-KI. Enthält jedoch keine Mastermind-Live-Formate.",
    related: ["Mastermind", "Fundament", "Finale Phase", "Prüfungssystem"],
  },
  {
    term: "Mastermind",
    definition:
      "Die volle Zugangsstufe: alles aus Orderflow Mastery plus laufende Live-Begleitung (Live-Tradings, Sonntags-Sonderwebinare, FAQ-/Open-Floor-Calls, Footprint-Workshop, Special Events). Mastermind-exklusive Inhalte sind an die Mitgliedschaft gebunden.",
    related: ["Orderflow Mastery", "Excellence", "Live Trading", "FAQ-Call"],
  },
  {
    term: "Excellence",
    definition:
      "Höchste Mastermind-Stufe mit persönlichem 1:1-Mentoring direkt durch Kaan: personalisierte Aufgaben, Performance-Kontrolle und Feinschliff der eigenen Edge. Plätze stark begrenzt; richtet sich an Trader mit hauptberuflichem Ziel.",
    related: ["Mastermind", "Mentoring"],
  },
  {
    term: "Fundament",
    definition:
      "Der gemeinsame Unterbau aller vier Wege: Onboarding, Grundverständnis, Grundlagen-Analyse (Marktphasen, Price Action, Volumen, Timeframes, ATR, Sessions, Kontext), SFA/Bias-Abgrenzung sowie Spielfeldanalyse und technische Basis. Wird von allen zuerst und der Reihe nach durchgearbeitet.",
    related: ["Spielfeldanalyse", "Price Action", "Kontext", "Finale Phase"],
  },
  {
    term: "Finale Phase",
    definition:
      "Der gemeinsame Abschluss, in den alle vier Wege münden: Research, Übergang zu Echtgeld und Skalierung. Hier werden Orderflow, Struktur, Management und Bias zur eigenen, geprüften Edge zusammengeführt.",
    related: ["Fundament", "Research", "Skalierung"],
  },
  {
    term: "Travis",
    definition:
      "Der KI-Chatbot der Plattform. Beantwortet Fachfragen und liefert passende Lektions-Zeitstempel, damit du die richtige Stelle im Video direkt findest.",
    related: ["Prüfungssystem", "Support"],
  },
  {
    term: "Prüfungssystem",
    definition:
      "Gating-Mechanismus des Lernpfads: Pro Prüfung 15 Fragen (5 leicht, 5 mittel, 5 schwer) mit Sofort-Feedback. Das nächste Modul wird erst nach bestandener Prüfung freigeschaltet. Videos mit Fragezeichen-Symbol haben darunter eine Prüfung.",
    related: ["Travis", "Fundament"],
  },
  {
    term: "Top-Down-Analyse",
    definition:
      "Multi-Timeframe-Vorgehen: höhere Zeiteinheiten (Daily/4H) geben Richtung und Kontext, kleinere (M15 → M5 und darunter) das präzise Einstiegs-Timing. Vom großen Bild herunter zum Entry-Chart arbeiten.",
    related: ["Timeframes", "Kontext", "Bias"],
  },
  {
    term: "Value Area",
    definition:
      "Der Preisbereich im Volumenprofil, in dem rund 70 % des Volumens gehandelt wurden (zwischen VAH und VAL). Markiert die als 'fair' akzeptierte Zone; Ränder dienen als Reaktions- und Bias-Referenzen.",
    related: ["Volumenprofil", "POC", "VWAP"],
  },
  {
    term: "Replay",
    definition:
      "Aufzeichnungs-/Wiedergabemodus, um vergangene Marktphasen nachzustellen und Setups risikofrei zu üben. Empfohlener erster Schritt der Übungsleiter Replay → Demo → Micro → Live.",
    related: ["Echtgeld", "Bookmap", "Research"],
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const faqs: FaqEntry[] = [
  {
    q: "Wo fange ich als kompletter Anfänger an?",
    a: "Mit dem Onboarding und dem gemeinsamen Fundament (Grundverständnis, Grundlagen-Analyse, Spielfeldanalyse, technische Grundlagen). Erst danach wählst du einen Weg (Scalping, Intraday, Dominiks Edge oder BIAS Mastery).",
    tags: ["einstieg", "fundament"],
  },
  {
    q: "Wie lautet mein temporäres Passwort und was muss ich beim ersten Login tun?",
    a: "Das temporäre Passwort ist 'traivend' (kleingeschrieben). Logge dich mit deiner registrierten E-Mail ein und ändere das Passwort SOFORT.",
    tags: ["onboarding", "login"],
  },
  {
    q: "Welchen Weg soll ich wählen – Scalping, Intraday, Dominik oder BIAS?",
    a: "Alle Wege starten auf demselben Fundament. Scalping ist orderflow-/sehr kurzfristig, die Intradaywelt und Dominiks Edge (SMC/ICT) sind tagesbasiert, die BIAS Mastery ist das inhaltliche Herzstück. Die Standard-Empfehlung ist die strukturierte Welt (BIAS-Pfad) zuerst, Orderflow/Scalping als Vertiefung.",
    tags: ["wege", "einstieg"],
  },
  {
    q: "Muss ich die Module in einer festen Reihenfolge machen?",
    a: "Ja, der Lernpfad ist sequenziell mit Prüfungs-Gating: Das nächste Modul wird erst nach bestandener Prüfung freigeschaltet. Erfahrene dürfen Videos teils überspringen und nur die Prüfungen machen.",
    tags: ["pruefung", "ablauf"],
  },
  {
    q: "Wie funktioniert das Prüfungssystem?",
    a: "Pro Prüfung gibt es 15 Fragen (5 leicht, 5 mittel, 5 schwer) mit Sofort-Feedback. Videos mit Fragezeichen-Symbol haben darunter eine Prüfung ('Prüfung starten').",
    tags: ["pruefung"],
  },
  {
    q: "Was ist Travis?",
    a: "Travis ist der KI-Chatbot der Plattform. Er beantwortet Fachfragen und liefert passende Lektions-Zeitstempel, damit du die Stelle im Video direkt findest.",
    tags: ["travis", "support"],
  },
  {
    q: "Brauche ich Vorwissen oder spezielle Software?",
    a: "Vorwissen ist nicht nötig – das Grundverständnis-Modul bringt dich von null an die Basics. Software (TradingView, optional ATAS/Bookmap) richtest du im technischen Grundlagen-Modul Schritt für Schritt ein.",
    tags: ["einstieg", "technik"],
  },
  {
    q: "Was ist der Unterschied zwischen Spielfeldanalyse und Bias?",
    a: "Die Spielfeldanalyse (SFA) ist das 'WO wir spielen' – der Wochenrahmen mit größeren Zonen. Die Bias ist das 'WIE wir spielen' – die tägliche Handelsrichtung. Man kann auch nur mit der Bias profitabel handeln und die SFA später ergänzen.",
    tags: ["bias", "analyse"],
  },
  {
    q: "Was sind Bias-Charakteristiken?",
    a: "Wiederkehrende, richtungsneutrale Verhaltensmuster des Marktes (keine Kerzenmuster). Auf ihrer Basis wird die Bias gesetzt oder validiert. Sie sind das Herzstück der BIAS Mastery (über 100 Lektionen).",
    tags: ["bias", "charakteristik"],
  },
  {
    q: "Was bedeutet Orderflow und warum ist er so wichtig?",
    a: "Orderflow ist die Gesamtheit aller Kauf-/Verkaufsaktivitäten (Limit-/Market-Orders, Geschwindigkeit, Veränderung). Er zeigt, wer den Markt gerade treibt, und ist der Kern von Kaans Scalping-Ansatz – sein 'Secret'.",
    tags: ["orderflow", "scalping"],
  },
  {
    q: "Welches Orderflow-Tool soll ich lernen – Footprint oder Bookmap?",
    a: "Beide zeigen weitgehend dasselbe. Die Empfehlung lautet: werde Meister EINES Tools. Beginne mit der Augenschulung (anschauen, wie es aussieht) und stelle die Einstellungen schrittweise ein.",
    tags: ["orderflow", "tools"],
  },
  {
    q: "Wie viele Setups soll ich am Anfang handeln?",
    a: "Als Anfänger nur Struktur- und Absorptionssetup, maximal 2-3 Setups gleichzeitig, und jedes Setup mindestens einen Monat testen. Spezialisierung schlägt Streuung.",
    tags: ["setups", "praxis"],
  },
  {
    q: "Wie vermeide ich Overtrading?",
    a: "Über klare Trade-Selektion, eine feste Routine und die Disziplin-Challenge: 1 Trade pro Tag über 10 Handelstage (bei Overtrading 3 Wochen). Es gibt dazu ein eigenes Overtrading-Webinar.",
    tags: ["psychologie", "overtrading"],
  },
  {
    q: "Wann sollte ich auf Echtgeld umsteigen?",
    a: "Erst bei konstanter Statistik. Der empfohlene Weg ist Replay → Demo → Micro → Live. Springe nicht vorschnell in die nächste Evaluation – die Setup-Entwicklung dauert mehrere Monate.",
    tags: ["echtgeld", "skalierung"],
  },
  {
    q: "Wie sollte meine tägliche Lern-Routine aussehen?",
    a: "Empfohlen sind täglich mindestens 15 Minuten Lektionen plus 15 Minuten Research. Qualität geht vor Geschwindigkeit; Module mehrfach durchlaufen (6-8x) ist normal.",
    tags: ["routine", "lernen"],
  },
  {
    q: "Was ist die Mastermind und brauche ich sie?",
    a: "Die Mastermind ist ein paralleler Tier mit Live-Tradings, FAQ-Calls, Special Events und Mentoring. Sie ist optional und nicht Voraussetzung für den Lernpfad – sinnvoll, sobald eine solide BIAS-/Praxis-Basis steht.",
    tags: ["mastermind", "tier"],
  },
  {
    q: "Was ist der Unterschied zwischen Mastermind und Excellence?",
    a: "Die normale Mastermind bietet automatisiertes Mentoring und Gruppen-Sessions. Excellence ist die höchste Stufe mit persönlicher 1:1-Betreuung direkt durch Kaan ('Persönliche Betreuung') und begrenzten Plätzen.",
    tags: ["mastermind", "excellence"],
  },
  {
    q: "Was bedeutet CRV?",
    a: "CRV ist das Chance-Risiko-Verhältnis – das Verhältnis von erwartetem Gewinn zu eingegangenem Risiko. Es wirkt als Multiplikator deines Risikos und ist ein Qualitätsmaß für jeden Trade.",
    tags: ["risiko", "crv"],
  },
  {
    q: "Auf welchem Timeframe handle ich?",
    a: "Die Analyse läuft Top-Down (Daily → H4 → H1 → M15), die Einstiege erfolgen auf M5 und darunter. Höhere Zeiteinheiten geben den Kontext, M5 das präzise Timing.",
    tags: ["timeframes", "analyse"],
  },
  {
    q: "Verliere ich meinen Zugang oder die Aufzeichnungen irgendwann?",
    a: "Der Kern-Zugang ist lebenslang – kein Zeitstress. Mastermind-exklusive Inhalte (z. B. Live Trading Mastermind, Special Events) verschwinden allerdings, wenn die Mastermind-Mitgliedschaft ausläuft.",
    tags: ["zugang", "mastermind"],
  },
  {
    q: "Was ist der Unterschied zwischen Orderflow Mastery und der Mastermind?",
    a: "Es ist derselbe Lehrplan, aber zwei Zugangsstufen. Orderflow Mastery (Basis) gibt dir den kompletten, lebenslangen Lehrplan als Aufzeichnungen in deinem Tempo – Fundament, alle vier Wege und die Finale Phase, inkl. Prüfungssystem und Travis-KI. Die Mastermind enthält alles aus der Basis PLUS die laufende Live-Begleitung (Live-Tradings, Sonntags-Sonderwebinare, FAQ-/Open-Floor-Calls, Footprint-Workshop, Special Events). Mastermind-Inhalte sind an die Mitgliedschaft gebunden; der Kern-Lehrplan bleibt dir.",
    tags: ["mastermind", "orderflow-mastery", "tier", "paket"],
  },
  {
    q: "Wann schaue ich Aufzeichnungen und wann sollte ich live dabei sein?",
    a: "Faustregel: Den Lehrplan (Module und Aufzeichnungen) schaust du in deinem eigenen Tempo – jederzeit und beliebig oft. Live dabei sein solltest du immer dann, wenn du Fragen stellen willst: Live-Tradings, FAQ-/Open-Floor-Calls und das Sonntags-Webinar bringen live am meisten, weil du direkt nachfragen kannst. Verpasste Live-Formate gibt es als Aufzeichnung im Mastermind-Bereich.",
    tags: ["aufzeichnung", "live", "webinar", "mastermind"],
  },
  {
    q: "Ab wann sollte ich bei den Webinaren live dabei sein?",
    a: "Sobald du die Bias-Grundlagen verstehst und konkrete eigene Fragen hast – dann profitierst du am meisten von Live-Tradings und Open-Floor-Calls, weil du in Echtzeit nachhaken kannst. Am Anfang reicht es, die Aufzeichnungen mitzunehmen; sobald du selbst analysierst und Punkte unklar bleiben, lohnt sich die Live-Teilnahme. Live-Formate gehören zum Mastermind-Paket.",
    tags: ["live", "webinar", "mastermind", "einstieg"],
  },
  {
    q: "Welche Tutorials sollte ich in einem Modul zuerst schauen?",
    a: "Jedes Modul hat empfohlene Tutorials – geh sie in der angegebenen Reihenfolge durch, denn sie bauen aufeinander auf. Starte immer mit der Einführung/den Grundlagen-Videos, bevor du in die Praxisbeispiele gehst. Frag den Roadmap-Lotsen 'Welche Tutorials zuerst?', dann nennt er dir für dein aktuelles Modul die konkrete Reihenfolge. Ein Modul mehrfach (6-8x) zu durchlaufen ist normal.",
    tags: ["tutorials", "reihenfolge", "lernen"],
  },
  {
    q: "Was ist das gemeinsame Fundament und warum starten alle dort?",
    a: "Das Fundament ist der gemeinsame Unterbau für alle vier Wege: Onboarding, charttechnisches und fundamentales Grundverständnis, die Grundlagen-Analyse (Marktphasen, Price Action, Volumen, Timeframes, ATR, Sessions, Kontext), der Unterschied SFA/Bias sowie Spielfeldanalyse und die technische Basis. Ohne dieses Fundament funktionieren Kontext und Bias später nicht – deshalb arbeitet es jeder zuerst und der Reihe nach durch, bevor sich die Wege öffnen.",
    tags: ["fundament", "einstieg", "ablauf"],
  },
  {
    q: "Kann ich die Wege kombinieren oder muss ich mich für einen entscheiden?",
    a: "Du musst dich nicht für immer festlegen. Alle vier Wege (Scalping, Intraday, Dominiks Edge, BIAS) starten auf demselben Fundament und münden später in dieselbe Finale Phase. Viele beginnen mit BIAS Mastery (geringste technische Hürde) und ergänzen später Orderflow/Scalping oder SMC als Vertiefung. Tipp: erst einen Weg sauber lernen, dann erweitern – Spezialisierung schlägt Streuung.",
    tags: ["wege", "kombinieren", "einstieg"],
  },
  {
    q: "Was ist Mastermind-exklusiv und im Basis-Zugang nicht enthalten?",
    a: "Der komplette aufgezeichnete Lehrplan ist in beiden Stufen enthalten. Mastermind-exklusiv sind die laufenden Live-Formate: Sonntags-Sonderwebinare, wöchentliche Live-Tradings, FAQ-/Open-Floor-Calls, der Footprint-Workshop, Special Events, die Live Trading Mastermind und – als höchste Stufe – das Excellence-1:1-Mentoring direkt mit Kaan. Diese Formate sind an die Mitgliedschaft gebunden und verschwinden, wenn sie ausläuft.",
    tags: ["mastermind", "exklusiv", "tier", "live"],
  },
];
