// AUTO-GENERIERT aus data/abw-full.json (+ Travis-Metadaten). Nicht von Hand editieren — gen_curriculum.js erneut laufen lassen.
import type { Curriculum } from "@/types";

export const curriculum: Curriculum = {
  "tracks": [
    {
      "id": "fundament",
      "name": "Gemeinsames Fundament",
      "color": "#f6a823",
      "kind": "shared",
      "order": 1
    },
    {
      "id": "scalping",
      "name": "Scalping-Welt",
      "sub": "Traivend Scalping · 498 L",
      "color": "#f6a823",
      "kind": "weg",
      "order": 2,
      "forWhom": "Für schnelle, ungeduldige Trader",
      "why": "Viele Trades, kurze Haltedauer (M1/M5), Fokus auf Trefferquote. Du willst aktiv am Markt sein und schnell entscheiden."
    },
    {
      "id": "intraday",
      "name": "Intraday-Welt",
      "sub": "Intraday · 274 L + Dominik's Edge",
      "color": "#38bdf8",
      "kind": "weg",
      "order": 3,
      "forWhom": "Wenn du Trades länger laufen lässt",
      "why": "Größere Tagesbewegungen mit Smart Money Concept — inkl. Dominik's Edge. Weniger Trades, mehr Geduld, größeres Chance-Risiko."
    },
    {
      "id": "bias",
      "name": "Bias",
      "sub": "Markttendenz lesen · Kern-Methodik · 509 L",
      "color": "#a78bfa",
      "kind": "weg",
      "order": 4,
      "forWhom": "Für strukturierte, analytische Trader",
      "why": "Lerne, die aktuelle Markttendenz (Bias) systematisch zu lesen: woher kommt der Markt, welche Phase, wohin tendiert er heute — klare Long/Short/Range-Richtung. Kaans Kern-Methodik wie bei Institutionen, inkl. Bias-Charakteristiken & Bias-System. So weißt du immer, WAS du WANN tust."
    },
    {
      "id": "finale",
      "name": "Finale Phase (gemeinsam)",
      "color": "#f6a823",
      "kind": "shared",
      "order": 5
    },
    {
      "id": "mastermind",
      "name": "Mastermind (parallel)",
      "color": "#f472b6",
      "kind": "overlay",
      "order": 6
    }
  ],
  "nodes": [
    {
      "id": "fundament-onboarding",
      "label": "Onboarding",
      "track": "fundament",
      "group": "Einstieg ins Trading",
      "order": 1,
      "tier": "beide",
      "lessonCount": 14,
      "purpose": "Dich in der Ausbildungsplattform und Community orientieren, damit du weißt, wo du was findest und wer dein Ansprechpartner ist.",
      "outcome": "Du kennst Team, Discord-Community, Mentoring/Mastermind und weißt, wie du strukturiert und konstant lernst.",
      "howToStart": "Allererstes Modul - einfach starten, kein Vorwissen nötig.",
      "prerequisites": "Keine - das ist der absolute Einstieg, Pflicht für alle.",
      "keyTopics": [
        "Team-Vorstellung",
        "Aufbau der Plattform",
        "Discord-Community",
        "Mentoring & Mastermind",
        "Support-System",
        "Lernroutine: konstant dranbleiben"
      ],
      "recommendedTutorials": [
        "ONBOARDING - EINFÜHRUNG",
        "ONBOARDING - AUSBILDUNGEN"
      ],
      "timingNote": "Ganz am Anfang, vor allem anderen. Mit dieser Ausbildungswelt starten, nicht mit fortgeschrittenen Orderflow-Inhalten.",
      "unlocks": [
        "fundament-charttechnisches-grundverständnis"
      ]
    },
    {
      "id": "fundament-charttechnisches-grundverständnis",
      "label": "Charttechnisches Grundverständnis",
      "track": "fundament",
      "group": "Einstieg ins Trading",
      "order": 2,
      "tier": "beide",
      "lessonCount": 30,
      "purpose": "Verstehen, wie ein Chart aufgebaut ist und wie man die reine Kursbewegung über Kerzen liest.",
      "outcome": "Du kannst einen Kerzenchart lesen: Open/High/Low/Close, bullische/bearische Kerzen, Körper und Dochte, Zeitbasierung.",
      "howToStart": "Direkt nach dem Onboarding; nebenbei einen nackten Kerzenchart ohne Indikatoren offen halten und mitvisualisieren.",
      "prerequisites": "Onboarding abgeschlossen.",
      "keyTopics": [
        "Was ist ein Chart",
        "Aufbau einer Kerze (OHLC)",
        "Bullish/Bearish Candles",
        "Körper & Schatten/Dochte",
        "zeitbasierte Charts (5M, Daily)",
        "Bid/Ask & Volumen"
      ],
      "recommendedTutorials": [
        "1. Aufbau einer Kerze",
        "2.1 Die Phasen der Ausbildung - Die Charttechnik"
      ],
      "timingNote": "Gehört eng mit dem fundamentalen Grundverständnis zusammen - 'das eine funktioniert nicht ohne das andere'.",
      "prereqIds": [
        "fundament-onboarding"
      ],
      "unlocks": [
        "fundament-fundamentales-grundverständnis"
      ]
    },
    {
      "id": "fundament-fundamentales-grundverständnis",
      "label": "Fundamentales Grundverständnis",
      "track": "fundament",
      "group": "Einstieg ins Trading",
      "order": 3,
      "tier": "beide",
      "lessonCount": 38,
      "purpose": "Verstehen, was überhaupt gehandelt wird und wie die Märkte wirtschaftlich funktionieren.",
      "outcome": "Du weißt, was Futures, Indizes (Nasdaq/S&P 500), Metalle und Rohstoffe sind, welche Rolle Broker spielen und wie Wirtschaftsdaten Volatilität erzeugen.",
      "howToStart": "Im Anschluss an die Charttechnik; die Theorie ist trocken, aber Pflichtfundament.",
      "prerequisites": "Onboarding; idealerweise parallel zur Charttechnik.",
      "keyTopics": [
        "Was sind Futures",
        "Indizes (Nasdaq, S&P 500)",
        "Metalle & Rohstoffe",
        "Rolle von Brokern",
        "Anlageklassen & Hedging",
        "Wirtschaftsdaten & Volatilität"
      ],
      "recommendedTutorials": [
        "Einleitung Grundlagen",
        "1. Futures",
        "Einleitung in das Modul Grundverständnis"
      ],
      "timingNote": "Bildet zusammen mit der Charttechnik das erste Fundament - beide ganz am Anfang.",
      "prereqIds": [
        "fundament-charttechnisches-grundverständnis"
      ],
      "unlocks": [
        "fundament-marktphasen-und-marktzyklen"
      ]
    },
    {
      "id": "fundament-marktphasen-und-marktzyklen",
      "label": "Marktphasen und Marktzyklen",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 4,
      "tier": "beide",
      "lessonCount": 14,
      "purpose": "Erkennen, in welcher Phase sich der Markt befindet (Trend vs. Range) und welchen Zyklus er durchläuft.",
      "outcome": "Du unterscheidest Trend- von Rangephasen und liest den Zyklus Akkumulation → Manipulation → Distribution → Stabilisierung.",
      "howToStart": "Nach den Grundverständnis-Modulen; an echten Charts üben, die aktuelle Phase zu benennen.",
      "prerequisites": "Charttechnisches und fundamentales Grundverständnis.",
      "keyTopics": [
        "Trendphasen (Ungleichgewicht)",
        "Rangephasen (Balance)",
        "Akkumulation/Manipulation/Distribution",
        "starke vs. schwache Trends",
        "Kerzenkörper & Volumen als Hinweis",
        "ca. 70% der Zeit Range"
      ],
      "recommendedTutorials": [
        "001 – Einführung in Marktphasen und Marktzyklen",
        "002 – Die unterschiedlichen Marktphasen"
      ],
      "timingNote": "Erstes Modul der Grundlagen-Analyse, baut direkt auf den Grundverständnis-Modulen auf.",
      "prereqIds": [
        "fundament-fundamentales-grundverständnis"
      ],
      "unlocks": [
        "fundament-price-action"
      ]
    },
    {
      "id": "fundament-price-action",
      "label": "Price Action",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 5,
      "tier": "beide",
      "lessonCount": 52,
      "purpose": "Die reine Kursbewegung lesen lernen - wie Angebot und Nachfrage sichtbar werden.",
      "outcome": "Du erkennst Marktstruktur, gute vs. schlechte Auktionen und leitest daraus Erwartungshaltung und Trendstärke ab.",
      "howToStart": "Nach den Marktphasen; das größte Grundlagen-Modul, daher in kurzen Lektionen über mehrere Tage.",
      "prerequisites": "Marktphasen und Marktzyklen.",
      "keyTopics": [
        "Struktur des Marktes",
        "Charakteristik & Dynamik",
        "Hochs/Tiefs richtig lesen",
        "gute vs. schlechte Auktionen",
        "Kontext & Erwartungshaltung",
        "Price Action über alle Timeframes"
      ],
      "recommendedTutorials": [
        "001 – Einführung in Marktstruktur und Preisbewegung",
        "2. Trendmarkt, Price Action"
      ],
      "timingNote": "Kernmodul (umfangreich) - ohne solide Price Action funktionieren Kontext und Bias später nicht.",
      "prereqIds": [
        "fundament-marktphasen-und-marktzyklen"
      ],
      "unlocks": [
        "fundament-volumen"
      ]
    },
    {
      "id": "fundament-volumen",
      "label": "Volumen",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 6,
      "tier": "beide",
      "lessonCount": 20,
      "purpose": "Volumen als Fußabdruck der großen Marktteilnehmer verstehen und für die Analyse nutzen.",
      "outcome": "Du liest Volumenprofil, VPOC, Value Area und Volumenbergkanten und unterscheidest nachhaltige von nicht nachhaltigen Bewegungen.",
      "howToStart": "Nach der Price Action; Volumenprofil in den Chart legen und High-/Low-Volume-Bereiche markieren.",
      "prerequisites": "Price Action.",
      "keyTopics": [
        "Was ist Volumen",
        "Volumenprofil (preisbasiert)",
        "VPOC",
        "Value Area (VAH/VAL)",
        "High vs. Low Volume",
        "Volumenbergkanten & Absorption"
      ],
      "recommendedTutorials": [
        "001.1 – Was ist Volumen",
        "010 – Das Prinzip der Volumenanalyse",
        "001.3 – Warum ist Volumen so wichtig"
      ],
      "timingNote": "Volumen ergänzt Price Action - ersetzt sie nicht, sondern bestätigt sie.",
      "prereqIds": [
        "fundament-price-action"
      ],
      "unlocks": [
        "fundament-timeframes"
      ]
    },
    {
      "id": "fundament-timeframes",
      "label": "Timeframes",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 7,
      "tier": "beide",
      "lessonCount": 6,
      "purpose": "Verstehen, welche Zeiteinheiten es gibt und wie man sie in einer Top-Down-Analyse kombiniert.",
      "outcome": "Du machst Multi-Timeframe-Analyse: höhere TF (Daily/4H) für die Richtung, kleinere TF (5M/1M) für den Einstieg.",
      "howToStart": "Kurzes Modul nach Volumen; an einem Markt vom Daily herunter bis zum Entry-Chart durchgehen.",
      "prerequisites": "Price Action und Volumen.",
      "keyTopics": [
        "verfügbare Timeframes",
        "Top-Down/Multi-Timeframe-Analyse",
        "höherer TF = stärker",
        "Bias auf höherem TF",
        "Entry auf kleinem TF",
        "Puzzlestücke zusammenfügen"
      ],
      "recommendedTutorials": [
        "001 – Einführung in Timeframes",
        "4. Timeframes und Tradingstile"
      ],
      "timingNote": "Kurzes Modul (6 Lektionen), verbindet die vorherigen Analyse-Bausteine.",
      "prereqIds": [
        "fundament-volumen"
      ],
      "unlocks": [
        "fundament-fundamentale-ereignisse"
      ]
    },
    {
      "id": "fundament-fundamentale-ereignisse",
      "label": "Fundamentale Ereignisse",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 8,
      "tier": "beide",
      "lessonCount": 24,
      "purpose": "News und Wirtschaftsdaten einordnen, um nicht überrascht zu werden - nicht um auf News zu traden.",
      "outcome": "Du kennst CPI, NFP, FOMC & Co., ihre Stärke-Stufen und passt Risiko und Erwartung rund um News an.",
      "howToStart": "Nach den Timeframes; Wirtschaftskalender (z.B. investing.com) öffnen und Termine der Woche markieren.",
      "prerequisites": "Grundlagen-Analyse-Module bis Timeframes.",
      "keyTopics": [
        "fundamentale Ereignisse erkennen",
        "CPI/NFP/FOMC/PPI",
        "Markt vor/während/nach News",
        "Stärke-Stufen (1-3 Sterne)",
        "Risikomanagement um News",
        "Wirtschaftskalender nutzen"
      ],
      "recommendedTutorials": [
        "001 – Einführung – Fundamentale Ereignisse",
        "002 Fundamentale Ereignisse - Wie beeinflussen sie den Markt"
      ],
      "timingNote": "Du bist kein News-Trader - Ziel ist Vorbereitung, nicht das Handeln der News selbst.",
      "prereqIds": [
        "fundament-timeframes"
      ],
      "unlocks": [
        "fundament-average-true-range"
      ]
    },
    {
      "id": "fundament-average-true-range",
      "label": "Average True Range",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 9,
      "tier": "beide",
      "lessonCount": 18,
      "purpose": "Die durchschnittliche Tagesbewegung (Volatilität) eines Marktes messen und als Referenz nutzen.",
      "outcome": "Du berechnest die ATR (z.B. 3-Tages-Schnitt), erkennst Erschöpfungszonen und setzt realistische Stops und Ziele.",
      "howToStart": "Nach den fundamentalen Ereignissen; ATR für deinen Markt berechnen und mit der gelaufenen Tagesstrecke abgleichen.",
      "prerequisites": "Grundlagen-Analyse bis Timeframes.",
      "keyTopics": [
        "Was ist die ATR",
        "Volatilität, nicht Richtung",
        "3-Tages-Berechnung in Ticks",
        "ca. 60% der ATR als sicheres Maß",
        "Erschöpfung/Korrekturwahrscheinlichkeit",
        "Inside/Outside Days"
      ],
      "recommendedTutorials": [
        "001 – Average True Range",
        "002 – ATR – Nutzen",
        "005 – ATR – Erwartungshaltung"
      ],
      "timingNote": "Wird oft zusammen mit Tagesrange/Volatilität betrachtet und mit Bias kombiniert.",
      "prereqIds": [
        "fundament-fundamentale-ereignisse"
      ],
      "unlocks": [
        "fundament-handelssessions"
      ]
    },
    {
      "id": "fundament-handelssessions",
      "label": "Handelssessions",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 10,
      "tier": "beide",
      "lessonCount": 32,
      "purpose": "Verstehen, wann welche Session aktiv ist und wie sie den Markt und das Timing prägen.",
      "outcome": "Du ordnest Asia-, EU/London- und US-Session ein und weißt, wann Liquidität und Volatilität am höchsten sind.",
      "howToStart": "Nach der ATR; die Session-Zeiten (deutsche Zeit) im Chart markieren und das Verhalten je Session beobachten.",
      "prerequisites": "Grundlagen-Analyse bis ATR.",
      "keyTopics": [
        "Asia-Session (ruhig, baut Struktur)",
        "EU/London (Weckruf, Tendenz)",
        "US/Cash Open (höchste Volatilität)",
        "Killzones & Öffnungszeiten",
        "Session-Übergänge für Timing",
        "session-angepasstes Risiko"
      ],
      "recommendedTutorials": [
        "001 – Einführung in die Handelssession",
        "003 – Welche gibt es",
        "005 – Asia Session"
      ],
      "timingNote": "Merksatz: Asia baut die Struktur, EU bestimmt die Tendenz, US macht die endgültige Bewegung.",
      "prereqIds": [
        "fundament-average-true-range"
      ],
      "unlocks": [
        "fundament-kontext-bestimmung"
      ]
    },
    {
      "id": "fundament-kontext-bestimmung",
      "label": "Kontext Bestimmung",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 11,
      "tier": "beide",
      "lessonCount": 7,
      "purpose": "Alle Analyse-Bausteine zu einem logischen Gesamtbild zusammenführen - dem Kompass für jede Entscheidung.",
      "outcome": "Du bestimmst den übergeordneten Kontext aus Struktur, Volumen, Liquidität, Sessions, ATR und News und leitest Erwartungshaltung & sinnvolle Setups ab.",
      "howToStart": "Nach den Sessions; im Daily/4H das Big Picture lesen und herunterbrechen auf die aktuelle Lage.",
      "prerequisites": "Alle vorherigen Grundlagen-Analyse-Module.",
      "keyTopics": [
        "Markt logisch einordnen",
        "Big-Picture-Analyse (Daily/4H)",
        "Trend- vs. Rangephase",
        "Volumen & Liquidität",
        "Tageszustand/ATR & Sessions",
        "Kontext für Stop/Take-Profit"
      ],
      "recommendedTutorials": [
        "001 Kontextbestimmung",
        "007 – Kontextbestimmung – Schluss"
      ],
      "timingNote": "Kurzes, aber zentrales Synthese-Modul - 'je klarer der Kontext, desto besser die Entscheidungen'.",
      "prereqIds": [
        "fundament-handelssessions"
      ],
      "unlocks": [
        "fundament-unterschied-zwischen-sfa-bias"
      ]
    },
    {
      "id": "fundament-unterschied-zwischen-sfa-bias",
      "label": "Unterschied zwischen SFA & BIAS",
      "track": "fundament",
      "group": "Grundlagen-Analyse",
      "order": 12,
      "tier": "beide",
      "lessonCount": 1,
      "purpose": "Klären, wie sich Spielfeldanalyse (wo wir spielen) und Bias (wie wir spielen) unterscheiden und ergänzen.",
      "outcome": "Du weißt, dass die SFA den Wochenrahmen liefert und die Bias den täglichen Plan präzisiert - und in welcher Reihenfolge du sie lernst.",
      "howToStart": "Kurzes Einzel-Lektions-Modul; einfach anschauen, bevor du in Spielfeldanalyse bzw. den Bias-Weg gehst.",
      "prerequisites": "Kontext Bestimmung.",
      "keyTopics": [
        "SFA = Wochenausblick/grober Rahmen",
        "Bias = täglicher Handelsplan",
        "größere vs. kleinere Zonen",
        "SFA sonntags, Bias täglich",
        "Bias allein bereits profitabel",
        "Reihenfolge: erst Bias, dann SFA"
      ],
      "recommendedTutorials": [
        "001 – Unterschied zwischen SFA und Bias"
      ],
      "timingNote": "Sehr kurz (1 Lektion); Empfehlung: zuerst Bias fokussieren, SFA nach ersten Erfolgen (2-3 Payouts).",
      "prereqIds": [
        "fundament-kontext-bestimmung"
      ],
      "unlocks": [
        "fundament-spielfeldanalyse"
      ]
    },
    {
      "id": "fundament-spielfeldanalyse",
      "label": "Spielfeldanalyse",
      "track": "fundament",
      "group": "Technik & Spielfeldanalyse",
      "order": 13,
      "tier": "beide",
      "lessonCount": 49,
      "purpose": "Den wöchentlichen Marktrahmen erstellen - wie eine Karte, die Orientierung vor dem Handeln gibt.",
      "outcome": "Du erstellst sonntags einen Wochenausblick mit Marktphase, Volumenzonen und mehreren Szenarien (inkl. Favorit).",
      "howToStart": "Nach dem SFA-vs-Bias-Modul; jeden Sonntag die übergeordnete Marktphase und Volumenanomalien einzeichnen.",
      "prerequisites": "Volumen, Marktphasen, Kontext und das SFA/Bias-Abgrenzungsmodul.",
      "keyTopics": [
        "Spielfeld als Karte/Orientierung",
        "Wochenausblick am Sonntag",
        "übergeordnete Marktphase",
        "Volumenprofil-Anomalien & Bergkanten",
        "akzeptierte vs. abgelehnte Zonen",
        "mehrere Szenarien + Favorit"
      ],
      "recommendedTutorials": [
        "009 – Bedeutung für Bias & Spielfeldanalyse"
      ],
      "timingNote": "Umfangreiches Modul (49 Lektionen); wird wöchentlich (sonntags) angewendet, nicht täglich.",
      "prereqIds": [
        "fundament-unterschied-zwischen-sfa-bias"
      ],
      "unlocks": [
        "fundament-technische-basis"
      ]
    },
    {
      "id": "fundament-technische-basis",
      "label": "Technische Basis",
      "track": "fundament",
      "group": "Technik & Spielfeldanalyse",
      "order": 14,
      "tier": "beide",
      "purpose": "Das technische Grund-Setup für Trading aufsetzen (Hardware, Software-Anforderungen, Einrichtung).",
      "outcome": "Du kennst die Mindestanforderungen und richtest dein System passend zu deinem Weg (Bias vs. Orderflow) ein.",
      "howToStart": "Parallel zur Spielfeldanalyse; mit dem starten, was dein gewählter Weg tatsächlich braucht.",
      "prerequisites": "Grundverständnis-Module; Entscheidung für deinen Weg hilfreich.",
      "keyTopics": [
        "technische Mindestanforderungen",
        "Hardware (RAM, GPU, Budget-PC)",
        "Internet/Leitung",
        "TradingView vs. Orderflow-Plattformen",
        "Setup-Einrichtung",
        "benötigte Timeframes"
      ],
      "recommendedTutorials": [
        "Einleitung Technik",
        "006 Was benötigt man technisch für die Bias",
        "Technische Mindestanforderung"
      ],
      "timingNote": "Praktisches Setup-Modul - so weit aufsetzen, wie es dein aktueller Lernstand verlangt.",
      "prereqIds": [
        "fundament-spielfeldanalyse"
      ],
      "unlocks": [
        "fundament-datenfeed"
      ]
    },
    {
      "id": "fundament-datenfeed",
      "label": "Datenfeed",
      "track": "fundament",
      "group": "Technik & Spielfeldanalyse",
      "order": 15,
      "tier": "beide",
      "purpose": "Verstehen, warum man Echtzeit-Marktdaten braucht und welchen Datenfeed man wählt.",
      "outcome": "Du weißt, welchen Feed (z.B. Rithmic vs. CQG) du für Charting bzw. Orderflow/Footprint brauchst und wie du ihn beziehst.",
      "howToStart": "Zusammen mit der technischen Basis; Datenfeed am besten direkt über den Broker einrichten.",
      "prerequisites": "Technische Basis; Klarheit über den eigenen Weg (Charting vs. Orderflow).",
      "keyTopics": [
        "Was ist ein Datenfeed",
        "Echtzeit- & Level-2-Daten (CME)",
        "Rithmic vs. CQG",
        "Feed für Footprint/Orderflow",
        "Gebühren pro Ausführung",
        "Bezug über Broker (z.B. AMP)"
      ],
      "recommendedTutorials": [
        "5. Die Datenfeed Auswahl"
      ],
      "timingNote": "Für reines Bias/Charting reicht weniger; voller Level-2-Feed erst nötig, wenn Orderflow/Footprint ansteht.",
      "prereqIds": [
        "fundament-technische-basis"
      ],
      "unlocks": [
        "fundament-plattformen"
      ]
    },
    {
      "id": "fundament-plattformen",
      "label": "Plattformen",
      "track": "fundament",
      "group": "Technik & Spielfeldanalyse",
      "order": 16,
      "tier": "beide",
      "purpose": "Die passende Trading- und Charting-Plattform auswählen und bedienen lernen.",
      "outcome": "Du startest mit TradingView für die Basis und kennst ATAS/Bookmap als fortgeschrittene Orderflow-Plattformen.",
      "howToStart": "Mit TradingView beginnen, weil es am einfachsten zu bedienen ist; Orderflow-Plattformen erst später.",
      "prerequisites": "Technische Basis und Datenfeed.",
      "keyTopics": [
        "TradingView (Einsteiger)",
        "Shortcuts & Zeichentools",
        "ATAS & Bookmap (fortgeschritten)",
        "Plattform-Anforderungen",
        "Bookmap optional für Bias",
        "Plattform passend zum Weg"
      ],
      "recommendedTutorials": [
        "Einleitung Technik",
        "006 Was benötigt man technisch für die Bias"
      ],
      "timingNote": "Klare Empfehlung: mit TradingView starten, fortgeschrittene Plattformen erst beim Orderflow.",
      "prereqIds": [
        "fundament-datenfeed"
      ],
      "unlocks": [
        "scalping-trademanagement",
        "intraday-einführung",
        "bias-technik-tradingview"
      ]
    },
    {
      "id": "scalping-trademanagement",
      "label": "Trademanagement",
      "track": "scalping",
      "group": "Vorbereitung: Management",
      "order": 1,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Lernen, wie man einen laufenden Trade fuehrt und kontrolliert - vom Einstieg bis zum Ausstieg. Trademanagement ist einer der entscheidenden Kernfaktoren fuer profitables Trading.",
      "outcome": "Du kannst zwischen passivem Management (Fill or Kill) und aktivem Management unterscheiden und Stops nachziehen sowie Teilgewinne sinnvoll mitnehmen.",
      "howToStart": "Direkt nach dem gemeinsamen Fundament starten - es bildet die Vorbereitung fuer die gesamte Scalping-Welt.",
      "prerequisites": "Abschluss des Gemeinsamen Fundaments (Price Action, Volumen, Marktphasen).",
      "keyTopics": [
        "Passives Management (Fill or Kill)",
        "Aktives Management",
        "Stops nachziehen",
        "Teilgewinnmitnahmen",
        "Take-Profit-Ziele vordefinieren",
        "Anpassung an Marktphase"
      ],
      "recommendedTutorials": [
        "Einfuehrung Trademanagement",
        "Aktives vs. passives Management"
      ],
      "timingNote": "Erstes Kapitel der Scalping-Welt - vor dem Orderflow durcharbeiten.",
      "unlocks": [
        "scalping-risikomanagement"
      ],
      "prereqIds": [
        "fundament-plattformen"
      ]
    },
    {
      "id": "scalping-risikomanagement",
      "label": "Risikomanagement",
      "track": "scalping",
      "group": "Vorbereitung: Management",
      "order": 2,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Das Risiko pro Trade und pro Session so steuern, dass ein einzelner Trade oder eine Pechstraehne nie das Konto zerstoert.",
      "outcome": "Du kannst Verlustlimits festlegen und so handeln, dass auch nach mehreren Fehltrades dein Konto intakt bleibt.",
      "howToStart": "Nach dem Trademanagement-Modul durcharbeiten.",
      "prerequisites": "Modul Trademanagement.",
      "keyTopics": [
        "Unterschied Money Management vs. Risikomanagement",
        "Risiko pro Trade",
        "Tages- und Wochenverlustlimits",
        "Kontogroesse",
        "Umgang mit unvorhersehbaren News-Bewegungen"
      ],
      "recommendedTutorials": [
        "Money Management vs. Risikomanagement",
        "Verlustlimits definieren"
      ],
      "timingNote": "Direkt nach Trademanagement, da beide eng zusammengehoeren.",
      "prereqIds": [
        "scalping-trademanagement"
      ],
      "unlocks": [
        "scalping-intraday-management"
      ]
    },
    {
      "id": "scalping-intraday-management",
      "label": "Intraday Management",
      "track": "scalping",
      "group": "Vorbereitung: Management",
      "order": 3,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Das Management speziell fuer laengere Intraday-Trades verstehen, bei denen Positionen ueber Stunden gehalten werden.",
      "outcome": "Du kannst einen Intraday-Trade ueber den Tag begleiten und das Management an Marktphasen anpassen.",
      "howToStart": "Nach Risikomanagement; baut auf den allgemeinen Management-Prinzipien auf.",
      "prerequisites": "Module Trademanagement und Risikomanagement.",
      "keyTopics": [
        "Halten ueber Stunden",
        "Anpassung an Marktphasen",
        "Imbalance-Phasen",
        "Stop-Anpassung im Trade",
        "Teilverkaeufe ueber den Tag"
      ],
      "recommendedTutorials": [
        "Intraday-Management Grundlagen"
      ],
      "timingNote": "Teil des Vorbereitungs-Kapitels Management.",
      "prereqIds": [
        "scalping-risikomanagement"
      ],
      "unlocks": [
        "scalping-scalping-management"
      ]
    },
    {
      "id": "scalping-scalping-management",
      "label": "Scalping Management",
      "track": "scalping",
      "group": "Vorbereitung: Management",
      "order": 4,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Die Besonderheiten des Managements beim Scalping verstehen - kleine Stops, hoehere Positionsgroesse und schnelle Entscheidungen.",
      "outcome": "Du kannst Scalping-Trades mit kleinen CRVs ueber Trefferquote und Profit Factor managen und erkennst, wann ein Scalp zum Intraday-Trade wird.",
      "howToStart": "Nach dem Intraday-Management als Abschluss des Management-Kapitels.",
      "prerequisites": "Vorherige Management-Module.",
      "keyTopics": [
        "Niedrigere CRVs akzeptieren",
        "Kleinere Stops, hoehere Groesse",
        "Trefferquote & Profit Factor",
        "Mehrere kleine Gewinnmitnahmen",
        "Max. 5-6 Trades pro Tag",
        "Scalp wird zu Intraday"
      ],
      "recommendedTutorials": [
        "Scalping-Management Besonderheiten"
      ],
      "timingNote": "Letztes Modul der Management-Vorbereitung.",
      "prereqIds": [
        "scalping-intraday-management"
      ],
      "unlocks": [
        "scalping-fpc-grundlagen"
      ]
    },
    {
      "id": "scalping-fpc-grundlagen",
      "label": "FPC Grundlagen",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 5,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Einstieg in den Footprint Chart (FPC) und das grundlegende Setup, bevor der eigentliche Orderflow gelesen wird.",
      "outcome": "Du kennst Aufbau und Bestandteile des Footprint Charts und kannst die Darstellung lesen.",
      "howToStart": "Erstes Modul des Orderflow-Kapitels 'THE SECRET'.",
      "prerequisites": "Management-Kapitel abgeschlossen.",
      "keyTopics": [
        "Footprint Chart Aufbau",
        "Bid-Ask-Volumen",
        "Das grosse Ganze betrachten",
        "Chart-Einstellungen",
        "Lesbarkeit des FPC"
      ],
      "recommendedTutorials": [
        "Einfuehrung Footprint Chart"
      ],
      "timingNote": "Auftakt des Orderflow-Kapitels - vor Delta und Setups.",
      "prereqIds": [
        "scalping-scalping-management"
      ],
      "unlocks": [
        "scalping-grundlagen-vom-orderflow"
      ]
    },
    {
      "id": "scalping-grundlagen-vom-orderflow",
      "label": "Grundlagen vom Orderflow",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 6,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Verstehen, was Orderflow ist - der Kernpunkt des kurzfristigen Handelns, der zeigt, was in Echtzeit hinter den Kursen passiert.",
      "outcome": "Du verstehst Kauf- und Verkaufsentscheidungen in Echtzeit und warum Orderflow als Kaan Aslans 'Secret' gilt.",
      "howToStart": "Direkt nach den FPC-Grundlagen.",
      "prerequisites": "FPC Grundlagen.",
      "keyTopics": [
        "Was hinter dem Markt passiert",
        "Echtzeit-Kauf/Verkauf",
        "Bestandteile des Orderflows",
        "Market Maker & Liquiditaet",
        "Orderflow als Puzzle"
      ],
      "recommendedTutorials": [
        "Einfuehrung in den Orderflow"
      ],
      "timingNote": "Herzstueck des Kapitels 'THE SECRET - Der Orderflow'.",
      "prereqIds": [
        "scalping-fpc-grundlagen"
      ],
      "unlocks": [
        "scalping-algos"
      ]
    },
    {
      "id": "scalping-algos",
      "label": "Algos",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 7,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Verstehen, wie algorithmische Marktteilnehmer (z.B. Mean-Reversion-Algos, Market Maker) den Orderflow beeinflussen.",
      "outcome": "Du erkennst typisches Algo-Verhalten und kannst es im Orderflow einordnen.",
      "howToStart": "Nach den Orderflow-Grundlagen.",
      "prerequisites": "Grundlagen vom Orderflow.",
      "keyTopics": [
        "Mean-Reversion-Algorithmen",
        "Algos in Trendbewegungen",
        "Market Maker & Spread",
        "Liquiditaetsbereitstellung",
        "Algo-Verhalten erkennen"
      ],
      "recommendedTutorials": [
        "Algos im Markt"
      ],
      "timingNote": "Teil des Orderflow-Kapitels.",
      "prereqIds": [
        "scalping-grundlagen-vom-orderflow"
      ],
      "unlocks": [
        "scalping-auktionsqualität-geschwindigkeit"
      ]
    },
    {
      "id": "scalping-auktionsqualität-geschwindigkeit",
      "label": "Auktionsqualität / -geschwindigkeit",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 8,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Bewerten, wie gesund eine Preisbewegung ist (Qualitaet) und wie schnell Orders gehandelt werden (Geschwindigkeit/Velocity).",
      "outcome": "Du kannst One-Way- von Two-Way-Auktionen unterscheiden und die Velocity fuer Ein-/Ausstieg und Positionsgroesse nutzen.",
      "howToStart": "Nach den Algos-Grundlagen.",
      "prerequisites": "Grundlagen vom Orderflow.",
      "keyTopics": [
        "One Way vs. Two Way Auction",
        "Auktionsgeschwindigkeit (Velocity)",
        "Gesunde vs. ungesunde Bewegung",
        "Velocity im Kontext",
        "Einfluss auf Positionsgroesse"
      ],
      "recommendedTutorials": [
        "Auktionsgeschwindigkeit - Definition",
        "Auktionsqualitaet - Anwendung in der Praxis"
      ],
      "timingNote": "Zentrales Orderflow-Konzept; mehrere Praxis-Videos.",
      "prereqIds": [
        "scalping-algos"
      ],
      "unlocks": [
        "scalping-fpc-footprint-chart"
      ]
    },
    {
      "id": "scalping-fpc-footprint-chart",
      "label": "FPC (Footprint Chart)",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 9,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Vertiefen, wie man das Bid-Ask-Volumen auf einzelnen Preisleveln liest und daraus Marktteilnehmer-Verhalten ableitet.",
      "outcome": "Du kannst gehandeltes Volumen pro Kerze und Preis interpretieren und Absorptionen sowie Imbalances im FPC erkennen.",
      "howToStart": "Nach Auktionsqualitaet, baut auf FPC Grundlagen auf.",
      "prerequisites": "FPC Grundlagen, Grundlagen vom Orderflow.",
      "keyTopics": [
        "Bid-Ask-Volumen pro Level",
        "Volumen pro Kerze",
        "Absorptionen lesen",
        "Imbalances im FPC",
        "Das grosse Ganze"
      ],
      "recommendedTutorials": [
        "Footprint Chart im Detail lesen"
      ],
      "timingNote": "Praxisteil des Orderflow-Kapitels.",
      "prereqIds": [
        "scalping-auktionsqualität-geschwindigkeit"
      ],
      "unlocks": [
        "scalping-delta-cum-delta"
      ]
    },
    {
      "id": "scalping-delta-cum-delta",
      "label": "Delta / Cum-Delta",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 10,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Verstehen, was Delta (Differenz aus Market-Kauf- und Verkaufsorders) und kumulatives Delta aussagen.",
      "outcome": "Du kannst Delta-Werte berechnen, Divergenzen erkennen und passive Marktteilnehmer identifizieren.",
      "howToStart": "Nach dem FPC-Modul.",
      "prerequisites": "FPC (Footprint Chart).",
      "keyTopics": [
        "Delta-Definition",
        "Nullpunkt als Schwelle",
        "Kumulatives Delta (Cum-Delta)",
        "Delta-Divergenzen",
        "Passive Marktteilnehmer erkennen"
      ],
      "recommendedTutorials": [
        "Delta - die Definition",
        "Cum-Delta in der Praxis"
      ],
      "timingNote": "Folgt direkt auf das FPC-Modul.",
      "prereqIds": [
        "scalping-fpc-footprint-chart"
      ],
      "unlocks": [
        "scalping-price-action-orderflow"
      ]
    },
    {
      "id": "scalping-price-action-orderflow",
      "label": "Price Action (Orderflow)",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 11,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Price Action als Resultat des Orderflows lesen und damit die aktuelle Marktphase bestimmen.",
      "outcome": "Du kannst Price Action ueber alle Zeiteinheiten bis zum Mikro-Kontext (Tick Charts, Bookmap) im Orderflow deuten.",
      "howToStart": "Nach dem Delta-Modul.",
      "prerequisites": "Delta / Cum-Delta, FPC.",
      "keyTopics": [
        "Price Action als Orderflow-Resultat",
        "Marktphasen erkennen",
        "Alle Zeiteinheiten",
        "Mikro-Kontext (Tick/Bookmap)",
        "Absorption am Higher Low",
        "Trendumkehr-Signale"
      ],
      "recommendedTutorials": [
        "Trendmarkt - Price Action",
        "Price Action im Orderflow lesen"
      ],
      "timingNote": "Verbindet klassische Price Action mit dem Orderflow.",
      "prereqIds": [
        "scalping-delta-cum-delta"
      ],
      "unlocks": [
        "scalping-liquidität-spoofing-flipping"
      ]
    },
    {
      "id": "scalping-liquidität-spoofing-flipping",
      "label": "Liquidität (Spoofing/Flipping)",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 12,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Verstehen, wie Liquiditaet im Markt genutzt und manipuliert wird (Spoofing) und wie die Folgebewegung (Flipping) aussieht.",
      "outcome": "Du erkennst Spoofing/Flipping und kannst Liquiditaet als Frontrun-Ziel oder Support/Resistance einordnen.",
      "howToStart": "Nach Price Action im Orderflow.",
      "prerequisites": "Grundlagen vom Orderflow, Delta.",
      "keyTopics": [
        "Liquiditaet als Frontrun-Ziel",
        "Hit-and-Run / Imbalance-Start",
        "Spoofing (verboten, aber taeglich)",
        "Flipping als Folgebewegung",
        "Support/Resistance aus Liquiditaet"
      ],
      "recommendedTutorials": [
        "Spoofing & Flipping - die Definition"
      ],
      "timingNote": "Fortgeschrittenes Orderflow-Thema.",
      "prereqIds": [
        "scalping-price-action-orderflow"
      ],
      "unlocks": [
        "scalping-korrelation"
      ]
    },
    {
      "id": "scalping-korrelation",
      "label": "Korrelation",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 13,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Orderflow-Events aus einem Markt auf einen korrelierten Markt uebertragen (z.B. ES auf NASDAQ).",
      "outcome": "Du kannst positive und negative Korrelationen nutzen, um zu beurteilen, wie sinnvoll der Orderflow in einem Markt ist.",
      "howToStart": "Nach dem Liquiditaets-Modul.",
      "prerequisites": "Grundlagen vom Orderflow.",
      "keyTopics": [
        "Events von Markt 1 auf Markt 2",
        "ES & NASDAQ",
        "Positive vs. negative Korrelation",
        "ueber-/normalproportional",
        "Korrelationssetup im Alltag"
      ],
      "recommendedTutorials": [
        "Korrelationssetup - Die Einleitung"
      ],
      "timingNote": "Eigenstaendiges Setup-Thema im Orderflow-Kapitel.",
      "prereqIds": [
        "scalping-liquidität-spoofing-flipping"
      ],
      "unlocks": [
        "scalping-anomalien"
      ]
    },
    {
      "id": "scalping-anomalien",
      "label": "Anomalien",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 14,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Abweichungen vom normalen Marktverhalten als Handelssignale erkennen.",
      "outcome": "Du kannst Anomalien nutzen, um einen Trade zu managen, einzugehen oder zu beenden.",
      "howToStart": "Nach dem Korrelations-Modul.",
      "prerequisites": "Solides Orderflow-Verstaendnis (Delta, Price Action).",
      "keyTopics": [
        "Abweichung vom Normalverhalten",
        "Anomalie als Signal",
        "Trade-Management aus Anomalien",
        "Ein-/Ausstieg aus Anomalien"
      ],
      "recommendedTutorials": [
        "Anomalien im Orderflow"
      ],
      "timingNote": "Vertiefendes Orderflow-Thema.",
      "prereqIds": [
        "scalping-korrelation"
      ],
      "unlocks": [
        "scalping-indikatoren"
      ]
    },
    {
      "id": "scalping-indikatoren",
      "label": "Indikatoren",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 15,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Erklärt die Intraday-relevanten Indikatoren wie ATR, VWAP und Volumenprofil als Hilfsmittel für realistische Erwartungen und Entries.",
      "outcome": "Du nutzt ATR für realistische Tagesbewegung, VWAP als Fair-Value- und Reaktionspunkt sowie Delta/Volumen zur Bestätigung.",
      "howToStart": "Beginne mit der ATR zur Einordnung der Tagesdynamik und ergänze schrittweise VWAP und Volumen-Tools.",
      "prerequisites": "Average-True-Range- und Volumen-Grundlagen aus dem Fundament.",
      "keyTopics": [
        "ATR (Pre-Market, US, gesamt)",
        "VWAP als Fair Value & Bias-Hilfe",
        "Delta / Cum-Delta",
        "Inside/Outside Days",
        "Volumenprofil & Naked Points",
        "Realistische Erwartungshaltung"
      ],
      "recommendedTutorials": [
        "73.3 Indikatoren im Orderflow Handel - VWAP Indikator"
      ],
      "timingNote": "Begleitend zu den Handelssystemen; Indikatoren immer im Kontext, nie isoliert.",
      "prereqIds": [
        "scalping-anomalien"
      ],
      "unlocks": [
        "scalping-erweiterte-marktmechanismen"
      ]
    },
    {
      "id": "scalping-erweiterte-marktmechanismen",
      "label": "Erweiterte Marktmechanismen",
      "track": "scalping",
      "group": "THE SECRET – Der Orderflow",
      "order": 16,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Fortgeschrittene Mechanismen wie Absorptionen, Liquiditaetsanalyse, Heatmaps und Fair Value Gaps verstehen.",
      "outcome": "Du kannst komplexe Orderflow-Situationen lesen und unsichtbare Liquiditaet sowie Absorptionen fuer Entscheidungen nutzen.",
      "howToStart": "Als Abschluss-Vertiefung des Orderflow-Kapitels.",
      "prerequisites": "Alle vorherigen Orderflow-Module.",
      "keyTopics": [
        "Absorptionen",
        "Unsichtbare Liquiditaet",
        "Delta-Analyse",
        "Heatmap-Analyse",
        "Fair Value Gaps als Einstieg",
        "Trendumkehr-Wahrscheinlichkeit"
      ],
      "recommendedTutorials": [
        "Erweiterte Marktmechanismen im Orderflow"
      ],
      "timingNote": "Letztes Modul des Orderflow-Kapitels.",
      "prereqIds": [
        "scalping-indikatoren"
      ],
      "unlocks": [
        "scalping-marktcharakteristiken-und-logiken"
      ]
    },
    {
      "id": "scalping-marktcharakteristiken-und-logiken",
      "label": "Marktcharakteristiken und Logiken",
      "track": "scalping",
      "group": "Fortgeschrittenes Fundament",
      "order": 17,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Eine tiefe Marktlogik aufbauen - verstehen, wer sich positioniert, wer verteidigt und was wirklich passiert.",
      "outcome": "Du triffst Handelsentscheidungen nur bei eindeutigen Signalen, gestuetzt auf eine nachvollziehbare Marktlogik.",
      "howToStart": "Erstes Modul des Kapitels 'Fortgeschrittenes Fundament' nach dem Orderflow.",
      "prerequisites": "Orderflow-Kapitel abgeschlossen.",
      "keyTopics": [
        "Tiefe Marktlogik",
        "Wer positioniert/verteidigt sich",
        "Eindeutige Signale",
        "Marktcharakteristiken",
        "Logik vor Aktion"
      ],
      "recommendedTutorials": [
        "Einfuehrung zum fortgeschrittenen Fundament"
      ],
      "timingNote": "Leitet das fortgeschrittene Fundament ein.",
      "prereqIds": [
        "scalping-erweiterte-marktmechanismen"
      ],
      "unlocks": [
        "scalping-die-entscheidenden-kernfaktoren"
      ]
    },
    {
      "id": "scalping-die-entscheidenden-kernfaktoren",
      "label": "Die entscheidenden Kernfaktoren",
      "track": "scalping",
      "group": "Fortgeschrittenes Fundament",
      "order": 18,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Die Kernfaktoren des Handels zusammenfuehren, die ueber Erfolg oder Misserfolg entscheiden (Logik, Velocity, Delta, Struktur, Volumen).",
      "outcome": "Du kannst die Kernfaktoren als zusammenhaengendes Puzzle bewerten, statt isoliert auf einen Parameter zu setzen.",
      "howToStart": "Nach den Marktcharakteristiken.",
      "prerequisites": "Marktcharakteristiken und Logiken, Orderflow-Wissen.",
      "keyTopics": [
        "Velocity + Delta + Struktur + Volumen",
        "Kernfaktoren als Puzzle",
        "Nachvollziehbare Logik",
        "Entscheidung bei eindeutigen Signalen"
      ],
      "recommendedTutorials": [
        "FAQ: Die 4 Kernfaktoren meines Handels"
      ],
      "timingNote": "Bündelt das bisherige Wissen vor dem Setup-Modul.",
      "prereqIds": [
        "scalping-marktcharakteristiken-und-logiken"
      ],
      "unlocks": [
        "scalping-was-ist-ein-trading-setup"
      ]
    },
    {
      "id": "scalping-was-ist-ein-trading-setup",
      "label": "Was ist ein Trading-Setup?",
      "track": "scalping",
      "group": "Fortgeschrittenes Fundament",
      "order": 19,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Definieren, was ein Trading-Setup ist - ein Regelwerk aus mehreren Parametern fuer Handelsentscheidungen.",
      "outcome": "Du verstehst, dass ein Setup Ein-/Ausstieg und Risiko ueber mehrere Parameter definiert und flexibel an Marktphasen anpassbar sein muss.",
      "howToStart": "Nach den Kernfaktoren.",
      "prerequisites": "Die entscheidenden Kernfaktoren.",
      "keyTopics": [
        "Regelwerk fuer Entscheidungen",
        "Mehrere Parameter statt einer",
        "Ein-/Ausstieg & Risiko definieren",
        "Resonanz aller Entscheidungen",
        "Flexibilitaet & Anpassung"
      ],
      "recommendedTutorials": [
        "Was ist ein Tradingsetup",
        "Entwicklung Tradingsetup"
      ],
      "timingNote": "Grundlagenmodul vor dem Orderflow Workshop.",
      "prereqIds": [
        "scalping-die-entscheidenden-kernfaktoren"
      ],
      "unlocks": [
        "scalping-orderflow-workshop"
      ]
    },
    {
      "id": "scalping-orderflow-workshop",
      "label": "Orderflow Workshop",
      "track": "scalping",
      "group": "Fortgeschrittenes Fundament",
      "order": 20,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Das gesamte Orderflow-Wissen praktisch in einem Workshop anwenden und das Lesen von Price Action im Orderflow ueben.",
      "outcome": "Du kannst die Feinheiten des Orderflow-Lesens praktisch umsetzen und das Gelernte am Markt anwenden.",
      "howToStart": "Als praktischer Abschluss des fortgeschrittenen Fundaments.",
      "prerequisites": "Alle Orderflow- und Setup-Module.",
      "keyTopics": [
        "Praktische Orderflow-Anwendung",
        "Price Action im Orderflow",
        "Live-Beispiele",
        "Setup-Lesen in Echtzeit"
      ],
      "recommendedTutorials": [
        "Footprint-Workshop",
        "Orderflow Workshop Aufzeichnung"
      ],
      "timingNote": "Workshop-Format - oft als Aufzeichnung verfuegbar.",
      "prereqIds": [
        "scalping-was-ist-ein-trading-setup"
      ],
      "unlocks": [
        "scalping-handelsansätze-scalping-10-setups"
      ]
    },
    {
      "id": "scalping-handelsansätze-scalping-10-setups",
      "label": "Handelsansätze – Scalping (10 Setups)",
      "track": "scalping",
      "group": "Findung der Edge",
      "order": 21,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Konkrete Scalping-Setups lernen, die miteinander kombinierbar sind, um die eigene Edge aufzubauen.",
      "outcome": "Du kennst die Scalping-Setups (z.B. Absorption, Divergenz, TCK, Struktursystem, FVG, Delta Reload) und kannst sie kombinieren.",
      "howToStart": "Erstes Modul des Kapitels 'Findung der Edge'.",
      "prerequisites": "Fortgeschrittenes Fundament abgeschlossen.",
      "keyTopics": [
        "Absorption",
        "Divergenz",
        "Tickchart-Konsolidierung (TCK)",
        "Struktur- & Fakeout-System",
        "Fair Value Gap / Engulfing EMA",
        "Delta Reload"
      ],
      "recommendedTutorials": [
        "Scalping-Handelsansaetze Uebersicht"
      ],
      "timingNote": "Mind. 30 Beispiele pro Setup im Replay durcharbeiten.",
      "prereqIds": [
        "scalping-orderflow-workshop"
      ],
      "unlocks": [
        "scalping-live-markt-analyse"
      ]
    },
    {
      "id": "scalping-live-markt-analyse",
      "label": "Live Markt Analyse",
      "track": "scalping",
      "group": "Findung der Edge",
      "order": 22,
      "tier": "beide",
      "purpose": "Die gelernten Setups und den Orderflow live am Markt analysieren und beobachten.",
      "outcome": "Du kannst Setups in Echtzeit erkennen und die Marktanalyse selbststaendig durchfuehren.",
      "howToStart": "Begleitend zu den Scalping-Setups anschauen.",
      "prerequisites": "Handelsansaetze Scalping.",
      "keyTopics": [
        "Echtzeit-Analyse",
        "Setup-Erkennung live",
        "Orderflow live lesen",
        "Marktphasen live"
      ],
      "recommendedTutorials": [
        "Live Markt Analyse Aufzeichnungen"
      ],
      "timingNote": "Live-Sessions; auch als Aufzeichnung verfuegbar.",
      "prereqIds": [
        "scalping-handelsansätze-scalping-10-setups"
      ],
      "unlocks": [
        "scalping-edge-schmiede"
      ]
    },
    {
      "id": "scalping-edge-schmiede",
      "label": "Edge Schmiede",
      "track": "scalping",
      "group": "Findung der Edge",
      "order": 23,
      "tier": "beide",
      "purpose": "Unterstützt dich dabei, deinen eigenen, nachhaltigen Marktvorteil (Trading-Edge) auf Basis deiner Persönlichkeit zu entwickeln und zu verfeinern.",
      "outcome": "Du verstehst, warum eine eigene Edge entscheidend ist, und beginnst, deinen individuellen Handelsstil systematisch herauszuarbeiten.",
      "howToStart": "Mit Selbstreflexion über Risikobereitschaft, Emotionen und Zeitbudget starten - du tradest dich selbst, nicht jemand anderen.",
      "prerequisites": "Grundverständnis von Bias und Smart Money Concept der Intraday-Welt.",
      "keyTopics": [
        "Trading-Edge = Trading-Persönlichkeit",
        "Selbstreflexion & Risikoprofil",
        "Nachhaltiger statt kurzfristiger Vorteil",
        "Spezialisierung wählen",
        "Strukturierte tägliche Analyse",
        "Prozess über Monate/Jahre"
      ],
      "timingNote": "Begleitendes Modul; die Edge entwickelt sich über Monate, nicht in einer Sitzung.",
      "prereqIds": [
        "scalping-live-markt-analyse"
      ],
      "unlocks": [
        "scalping-tradingplan"
      ]
    },
    {
      "id": "scalping-tradingplan",
      "label": "Tradingplan",
      "track": "scalping",
      "group": "Findung der Edge",
      "order": 24,
      "tier": "beide",
      "purpose": "Einen klaren, schriftlichen Tradingplan erstellen, der Regeln, Setups, Risiko und Sessions festhaelt.",
      "outcome": "Du hast einen verbindlichen Tradingplan, den du diszipliniert befolgst und gegen den du dich reflektierst.",
      "howToStart": "Nach der Edge Schmiede, sobald die Setups feststehen.",
      "prerequisites": "Edge Schmiede.",
      "keyTopics": [
        "Regelwerk festhalten",
        "Setups & Sessions",
        "Risikoregeln",
        "Disziplin & Reflexion",
        "Anpassung an den Markt"
      ],
      "recommendedTutorials": [
        "Tradingplan erstellen"
      ],
      "timingNote": "Schriftlicher Plan vor dem Echtgeld.",
      "prereqIds": [
        "scalping-edge-schmiede"
      ],
      "unlocks": [
        "scalping-researchmodul"
      ]
    },
    {
      "id": "scalping-researchmodul",
      "label": "Researchmodul",
      "track": "scalping",
      "group": "Findung der Edge",
      "order": 25,
      "tier": "beide",
      "purpose": "Den mehrmonatigen Research-Prozess lernen, mit dem man Setups per Backtesting und Replay validiert.",
      "outcome": "Du kannst genug Daten sammeln (100-200+ Beispiele pro Setup), um nachhaltige Profitabilitaet zu belegen und Setups fein zu justieren.",
      "howToStart": "Begleitend zur Edge Schmiede und zum Tradingplan.",
      "prerequisites": "Handelsansaetze Scalping.",
      "keyTopics": [
        "Backtesting & Replay-Modus",
        "100-200+ Beispiele pro Setup",
        "Datenbasis fuer Nachhaltigkeit",
        "Fein-Justierung",
        "Wahrscheinlichkeiten maximieren"
      ],
      "recommendedTutorials": [
        "Research-Prozess fuer Setups"
      ],
      "timingNote": "Laengster Teil der Ausbildung - dauert mehrere Monate.",
      "prereqIds": [
        "scalping-tradingplan"
      ],
      "unlocks": [
        "scalping-die-tradingpsychologie-kaan"
      ]
    },
    {
      "id": "scalping-die-tradingpsychologie-kaan",
      "label": "Die Tradingpsychologie (Kaan)",
      "track": "scalping",
      "group": "Psychologie & Disziplin",
      "order": 26,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Die mentale Seite des Tradings verstehen - man tradet seine Persoenlichkeit, und Inkonsistenz liegt meist 'zwischen den Ohren'.",
      "outcome": "Du synchronisierst dein 'System im Kopf' mit deinem System auf dem Papier und verbindest TA, Risiko und Emotionen.",
      "howToStart": "Begleitend zur Edge-Findung; psychologisch parallel durcharbeiten.",
      "prerequisites": "Keine harten Voraussetzungen - parallel empfohlen.",
      "keyTopics": [
        "Man tradet seine Persoenlichkeit",
        "System im Kopf vs. auf Papier",
        "3 Saeulen: TA, Risiko, Emotionen",
        "Buchgrundlagen (Douglas, Tender)",
        "Konsistenz"
      ],
      "recommendedTutorials": [
        "Trading-Psychologie Webinar Part 1-4"
      ],
      "timingNote": "Webinarreihe (Kaan & Alex) - als Aufzeichnung verfuegbar.",
      "prereqIds": [
        "scalping-researchmodul"
      ],
      "unlocks": [
        "scalping-alex-psycho"
      ]
    },
    {
      "id": "scalping-alex-psycho",
      "label": "Alex Psycho",
      "track": "scalping",
      "group": "Psychologie & Disziplin",
      "order": 27,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Vertiefende Psychologie-Inhalte von Alex - praktische Erfahrungen zu Mindset, Selbstreflexion und Disziplin.",
      "outcome": "Du erkennst eigene psychologische Muster und kannst mit Selbstreflexion und einem Trading-Journal gegensteuern.",
      "howToStart": "Im Anschluss an Kaans Psychologie-Modul.",
      "prerequisites": "Die Tradingpsychologie (Kaan) empfohlen.",
      "keyTopics": [
        "Mindset & Selbstreflexion",
        "Disziplin vs. Motivation",
        "Trading-Journal",
        "Praxis statt Theorie",
        "Emotionssteuerung"
      ],
      "recommendedTutorials": [
        "Alex Psychologie-Webinare"
      ],
      "timingNote": "Ergaenzt Kaans Psychologie; Webinar/Aufzeichnung.",
      "prereqIds": [
        "scalping-die-tradingpsychologie-kaan"
      ],
      "unlocks": [
        "scalping-wake-up-calls"
      ]
    },
    {
      "id": "scalping-wake-up-calls",
      "label": "Wake-Up-Calls",
      "track": "scalping",
      "group": "Psychologie & Disziplin",
      "order": 28,
      "tier": "beide",
      "purpose": "Motivierende Webinare, die nach Pausen die Community wachruetteln und Mindset-Themen behandeln.",
      "outcome": "Du holst dir neue Motivation und Disziplin-Impulse aus echten Trainer-Erfahrungen.",
      "howToStart": "Bei Bedarf zur Motivation anschauen - keine feste Reihenfolge.",
      "prerequisites": "Keine.",
      "keyTopics": [
        "Mindset & Motivation",
        "Selbstreflexion",
        "Disziplin",
        "Praxiserfahrungen der Trainer"
      ],
      "recommendedTutorials": [
        "Wake Up Call Part 1-4"
      ],
      "timingNote": "Lockere Webinar-Reihe; als Aufzeichnung jederzeit abrufbar.",
      "prereqIds": [
        "scalping-alex-psycho"
      ],
      "unlocks": [
        "scalping-overtrading-webinar"
      ]
    },
    {
      "id": "scalping-overtrading-webinar",
      "label": "Overtrading Webinar",
      "track": "scalping",
      "group": "Psychologie & Disziplin",
      "order": 29,
      "tier": "beide",
      "purpose": "Overtrading verstehen und vermeiden - den 'Geisteszustand, in dem man sich selbst nicht mehr kontrolliert'.",
      "outcome": "Du erkennst Overtrading-Symptome fruehzeitig und steuerst mit Regeln und Journal dagegen.",
      "howToStart": "Spaetestens vor dem Echtgeld-Uebergang anschauen.",
      "prerequisites": "Keine harten - Psychologie-Module empfohlen.",
      "keyTopics": [
        "Overtrading-Definition",
        "Symptome (Groesse erhoehen, kleine Stops)",
        "Impulsives Ein-/Aussteigen",
        "Trading-Journal",
        "Strikte Regeln"
      ],
      "recommendedTutorials": [
        "Overtrading Webinar (ca. 1h 40m)"
      ],
      "timingNote": "Webinar-Aufzeichnung; vor Echtgeld besonders wichtig.",
      "prereqIds": [
        "scalping-wake-up-calls"
      ],
      "unlocks": [
        "scalping-umsetzung-ins-echtgeld-ek"
      ]
    },
    {
      "id": "scalping-umsetzung-ins-echtgeld-ek",
      "label": "Umsetzung ins Echtgeld – EK",
      "track": "scalping",
      "group": "Echtgeld & Skalierung",
      "order": 30,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Den Uebergang ins Echtgeld mit eigenem Kapital (EK) verstehen - mit mehr Flexibilitaet, aber hoeherer emotionaler Belastung.",
      "outcome": "Du weisst, wie du ein Eigenkapitalkonto (ggf. mit GmbH-Struktur) aufbaust und Kosten absetzt.",
      "howToStart": "Erst nachdem Edge, Tradingplan und Psychologie stehen.",
      "prerequisites": "Tradingplan, Research, Psychologie-Module.",
      "keyTopics": [
        "Eigenkapital-Trading",
        "Hoehere emotionale Belastung",
        "GmbH-Struktur",
        "Kosten absetzen",
        "Demo bringt nur begrenzt weiter"
      ],
      "recommendedTutorials": [
        "Uebergang Demo zu Echtgeld",
        "Eigenkapital vs. Fremdkapital"
      ],
      "timingNote": "Kapitel 'Echtgeld & Skalierung'; EK meist nach FK-Erfolg.",
      "prereqIds": [
        "scalping-overtrading-webinar"
      ],
      "unlocks": [
        "scalping-umsetzung-ins-echtgeld-fk"
      ]
    },
    {
      "id": "scalping-umsetzung-ins-echtgeld-fk",
      "label": "Umsetzung ins Echtgeld – FK",
      "track": "scalping",
      "group": "Echtgeld & Skalierung",
      "order": 31,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Den empfohlenen Einstieg ins Echtgeld ueber Fremdkapital (Prop-Firmen) verstehen - geringeres eigenes Risiko, klare Regeln.",
      "outcome": "Du kennst Prop-Firmen-Regeln (z.B. keine Overnight-Positionen) und planst, bis zu konstanten 20-25k Gewinnen aus FK zu traden.",
      "howToStart": "Empfohlener erster Echtgeld-Schritt nach kurzer Demo-Phase.",
      "prerequisites": "Tradingplan, Research, Psychologie-Module.",
      "keyTopics": [
        "Fremdkapital / Prop-Firmen",
        "Strenge Regeln (keine Overnights)",
        "Weniger emotionaler Stress",
        "Evaluations-Accounts",
        "20-25k als Ziel vor EK"
      ],
      "recommendedTutorials": [
        "Echtgeld ueber Prop-Firmen",
        "Mastermind FAQ Dominik"
      ],
      "timingNote": "FK vor EK empfohlen; nicht zu lange im Demo bleiben.",
      "prereqIds": [
        "scalping-umsetzung-ins-echtgeld-ek"
      ],
      "unlocks": [
        "scalping-die-skalierung"
      ]
    },
    {
      "id": "scalping-die-skalierung",
      "label": "Die Skalierung",
      "track": "scalping",
      "group": "Echtgeld & Skalierung",
      "order": 32,
      "tier": "beide",
      "purpose": "Lernen, wie man Kontogroesse und Positionsgroesse nach konstanter Profitabilitaet schrittweise hochskaliert.",
      "outcome": "Du kannst dein Trading kontrolliert vergroessern, ohne Risikomanagement und Disziplin zu verlieren.",
      "howToStart": "Letztes Modul - erst wenn konstant profitabel im Echtgeld.",
      "prerequisites": "Echtgeld-Module (EK/FK), konstante Profitabilitaet.",
      "keyTopics": [
        "Positionsgroesse erhoehen",
        "Konto skalieren",
        "Risiko mitskalieren",
        "Emotionale Herausforderung",
        "Schrittweises Vorgehen"
      ],
      "recommendedTutorials": [
        "Skalierung des Kontos"
      ],
      "timingNote": "Abschluss der Scalping-Welt; vor der finalen Researchwelt.",
      "prereqIds": [
        "scalping-umsetzung-ins-echtgeld-fk"
      ],
      "unlocks": [
        "finale-einführung-research"
      ]
    },
    {
      "id": "intraday-einführung",
      "label": "Einführung",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 1,
      "tier": "beide",
      "purpose": "Gibt dir den Überblick über die Intraday-Welt und zeigt, wie du zu jeder Zeit alles aus einem Chart lesen kannst. Ideal für Trader, die Flexibilität und Individualität brauchen.",
      "outcome": "Du verstehst den Aufbau der Intraday-Welt, für wen Intraday geeignet ist und wie du strukturiert mit der Chartanalyse aus Price Action plus Volumen startest.",
      "howToStart": "Direkt nach Freischaltung der Intraday-Welt (ca. ab dem fortgeschrittenen Fundament im Scalping-Bereich) als erstes Modul ansehen.",
      "prerequisites": "Gemeinsames Fundament bzw. die Scalping-Grundlagen bis zum fortgeschrittenen Fundament (ca. Punkt 8).",
      "keyTopics": [
        "Was ist Intraday-Trading",
        "Kontextbestimmung (Intraday, erweitert, übergeordnet)",
        "Price Action + Volumen kombiniert",
        "Für wen Intraday geeignet ist",
        "Weniger stressig als Scalping",
        "Lifetime-Zugang & freie Lerngeschwindigkeit"
      ],
      "recommendedTutorials": [
        "Zuerst Einführung, danach Smart Money Concept"
      ],
      "timingNote": "Erstes Modul der Intraday-Welt; wird nach den gemeinsamen Grundlagen freigeschaltet.",
      "unlocks": [
        "intraday-smart-money-concept"
      ],
      "prereqIds": [
        "fundament-plattformen"
      ]
    },
    {
      "id": "intraday-smart-money-concept",
      "label": "Smart Money Concept",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 2,
      "tier": "beide",
      "purpose": "Vermittelt, wie institutionelle Marktteilnehmer (Smart Money) ihr Geld in den Markt legen und herausziehen, damit du dich mit ihnen statt gegen sie positionierst.",
      "outcome": "Du erkennst Marktmanipulation, Stop Hunts und Liquiditätsabgriffe und kannst Orderblocks, Fair Value Gaps und Supply/Demand-Zonen im Kontext lesen.",
      "howToStart": "Nach der Einführung; baue zunächst das Verständnis für Liquidität und institutionelles Verhalten auf, bevor du einzelne Tools handelst.",
      "prerequisites": "Modul Einführung der Intraday-Welt und Price-Action-Grundlagen.",
      "keyTopics": [
        "Institutionelles Verhalten / Smart vs. Dump Money",
        "Orderblocks & Breaker Blocks",
        "Fair Value Gaps",
        "Supply & Demand Zonen",
        "Liquidität & Stop Hunting",
        "SMC nie isoliert anwenden"
      ],
      "recommendedTutorials": [
        "46. Smart Money Concept - die Definition",
        "49. Smart Money Concept - Die Zusammenfassung"
      ],
      "timingNote": "SMC bildet die theoretische Basis für Dominik's Edge im zweiten Kapitel.",
      "prereqIds": [
        "intraday-einführung"
      ],
      "unlocks": [
        "intraday-bias-intraday"
      ]
    },
    {
      "id": "intraday-bias-intraday",
      "label": "Bias (Intraday)",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 3,
      "tier": "beide",
      "purpose": "Hilft dir, die Markttendenz für den aktuellen Handelstag zu bestimmen, damit du mit der richtigen Erwartungshaltung und nicht blind handelst.",
      "outcome": "Du kannst aus Vortagen, Volumen-Position und jüngster Vergangenheit eine fundierte Long-/Short-/Range-Erwartung für den Tag ableiten.",
      "howToStart": "Beginne mit der Position des Kurses zum Hauptvolumen des Vortags und betrachte die letzten 3-6 Handelstage.",
      "prerequisites": "Verständnis von Price Action, Volumenprofil und Marktphasen aus dem Fundament.",
      "keyTopics": [
        "Daily/Intraday-Bias als Markttendenz",
        "Position zum Vortags-Hauptvolumen",
        "Betrachtungszeitraum (3-6 Tage)",
        "Fortsetzung vs. Korrektur",
        "Inside Days & 50:50-Situationen meiden",
        "Realistische Bewegungserwartung"
      ],
      "recommendedTutorials": [
        "12 - Die Interpretation - Intraday Bias",
        "053 Bias Charakteristik 17 - Inside Day"
      ],
      "timingNote": "Nach dem SMC-Modul; liefert den täglichen Richtungsrahmen für die Handelssysteme.",
      "prereqIds": [
        "intraday-smart-money-concept"
      ],
      "unlocks": [
        "intraday-edge-schmiede"
      ]
    },
    {
      "id": "intraday-edge-schmiede",
      "label": "Edge Schmiede",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 4,
      "tier": "beide",
      "purpose": "Unterstützt dich dabei, deinen eigenen, nachhaltigen Marktvorteil (Trading-Edge) auf Basis deiner Persönlichkeit zu entwickeln und zu verfeinern.",
      "outcome": "Du verstehst, warum eine eigene Edge entscheidend ist, und beginnst, deinen individuellen Handelsstil systematisch herauszuarbeiten.",
      "howToStart": "Mit Selbstreflexion über Risikobereitschaft, Emotionen und Zeitbudget starten - du tradest dich selbst, nicht jemand anderen.",
      "prerequisites": "Grundverständnis von Bias und Smart Money Concept der Intraday-Welt.",
      "keyTopics": [
        "Trading-Edge = Trading-Persönlichkeit",
        "Selbstreflexion & Risikoprofil",
        "Nachhaltiger statt kurzfristiger Vorteil",
        "Spezialisierung wählen",
        "Strukturierte tägliche Analyse",
        "Prozess über Monate/Jahre"
      ],
      "timingNote": "Begleitendes Modul; die Edge entwickelt sich über Monate, nicht in einer Sitzung.",
      "prereqIds": [
        "intraday-bias-intraday"
      ],
      "unlocks": [
        "intraday-handelssysteme"
      ]
    },
    {
      "id": "intraday-handelssysteme",
      "label": "Handelssysteme",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 5,
      "tier": "beide",
      "purpose": "Stellt die konkreten Intraday-Setups bereit, mit denen du Bias und SMC in handelbare Einstiege übersetzt.",
      "outcome": "Du kennst mehrere strukturierte Setups und kannst je nach Marktsituation das passende auswählen und sauber traden.",
      "howToStart": "Wähle nach gefestigter Bias zunächst ein bis zwei Setups und übe diese, bevor du das Repertoire erweiterst.",
      "prerequisites": "Module Bias (Intraday) und Smart Money Concept.",
      "keyTopics": [
        "Klassensystem & Struktursystem",
        "Extrempunkt-Fakeout-System",
        "Fair-Value-Gap-Setup",
        "Stacked Imbalances",
        "H1-Ablehnung / Engulfing EMA",
        "Delta Reload"
      ],
      "timingNote": "Nach Bias und Edge Schmiede; bildet zusammen mit dem Management die praktische Umsetzung.",
      "prereqIds": [
        "intraday-edge-schmiede"
      ],
      "unlocks": [
        "intraday-indikatoren"
      ]
    },
    {
      "id": "intraday-indikatoren",
      "label": "Indikatoren",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 6,
      "tier": "beide",
      "purpose": "Erklärt die Intraday-relevanten Indikatoren wie ATR, VWAP und Volumenprofil als Hilfsmittel für realistische Erwartungen und Entries.",
      "outcome": "Du nutzt ATR für realistische Tagesbewegung, VWAP als Fair-Value- und Reaktionspunkt sowie Delta/Volumen zur Bestätigung.",
      "howToStart": "Beginne mit der ATR zur Einordnung der Tagesdynamik und ergänze schrittweise VWAP und Volumen-Tools.",
      "prerequisites": "Average-True-Range- und Volumen-Grundlagen aus dem Fundament.",
      "keyTopics": [
        "ATR (Pre-Market, US, gesamt)",
        "VWAP als Fair Value & Bias-Hilfe",
        "Delta / Cum-Delta",
        "Inside/Outside Days",
        "Volumenprofil & Naked Points",
        "Realistische Erwartungshaltung"
      ],
      "recommendedTutorials": [
        "73.3 Indikatoren im Orderflow Handel - VWAP Indikator"
      ],
      "timingNote": "Begleitend zu den Handelssystemen; Indikatoren immer im Kontext, nie isoliert.",
      "prereqIds": [
        "intraday-handelssysteme"
      ],
      "unlocks": [
        "intraday-management"
      ]
    },
    {
      "id": "intraday-management",
      "label": "Management",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 7,
      "tier": "beide",
      "purpose": "Behandelt Trade- und Risikomanagement speziell für Intraday, wo Stop-Losses größer und Positionsgrößen kleiner sind als beim Scalping.",
      "outcome": "Du kannst Trades aktiv managen, Stops nachziehen und dein Risiko an die größeren Intraday-Strecken anpassen.",
      "howToStart": "Definiere dein Risk-Money pro Trade und plane wegen größerer SLs von Beginn an kleinere Positionsgrößen ein.",
      "prerequisites": "Risikomanagement-Grundlagen sowie das Modul Handelssysteme.",
      "keyTopics": [
        "Größere Stop-Losses, kleinere Size",
        "Dynamisches SL-Nachziehen",
        "Multi-Timeframe-Management (10s / Tick-Charts)",
        "Delta-Monitoring im Trade",
        "Längere Strecken mitnehmen",
        "Risk-Money in Gesamtkonzept einbetten"
      ],
      "recommendedTutorials": [
        "FAQ Aufzeichnung vom 03.02.2026 (Erwartungshaltung, Management)"
      ],
      "timingNote": "Eng verzahnt mit den Handelssystemen; vor dem Echtgeld-Einsatz festigen.",
      "prereqIds": [
        "intraday-indikatoren"
      ],
      "unlocks": [
        "intraday-marktzyklen-und-handelssessions"
      ]
    },
    {
      "id": "intraday-marktzyklen-und-handelssessions",
      "label": "Marktzyklen und Handelssessions",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 8,
      "tier": "beide",
      "purpose": "Zeigt, wie sich der Markt in wiederkehrenden Zyklen verhält und wie Asia-, EU/London- und US-Session den Handelstag strukturieren.",
      "outcome": "Du weißt, welche Session welche Leistung bringt und kannst Setups, Erwartungen und Risiko sessionabhängig timen.",
      "howToStart": "Ordne deine Analyse nach dem Merksatz: Asia baut die Struktur, EU bestimmt die Tendenz, US macht die endgültige Bewegung.",
      "prerequisites": "Modul Handelssessions aus dem Fundament.",
      "keyTopics": [
        "Marktzyklen als wiederkehrende Muster",
        "Asia: Struktur, ruhig/rangelastig",
        "EU/London: Tendenz, mehr Volatilität",
        "US: höchste Velocity, Cash-Open",
        "Liquiditäts- & Volatilitätsprofile je Session",
        "Akkumulation über Session-Ranges"
      ],
      "recommendedTutorials": [
        "001 – Einführung in die Handelssession",
        "029 – Zusammenfassung",
        "005 – Marktzyklen"
      ],
      "timingNote": "Liefert das zeitliche Timing-Gerüst für Bias und Setups.",
      "prereqIds": [
        "intraday-management"
      ],
      "unlocks": [
        "intraday-mindset"
      ]
    },
    {
      "id": "intraday-mindset",
      "label": "Mindset",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 9,
      "tier": "beide",
      "purpose": "Vermittelt die mentale Grundhaltung für Intraday: Geduld, Disziplin und realistische Erwartungen, weil Setups oft lange auf sich warten lassen.",
      "outcome": "Du gehst mit der mentalen Belastung um, handelst rational statt impulsiv und weißt, ob Intraday zu deinem Charakter passt.",
      "howToStart": "Akzeptiere, dass Disziplin (auch ohne Motivation) und Geduld vor und im Trade die Basis sind, und prüfe ehrlich deinen Charaktertyp.",
      "prerequisites": "Keine festen; idealerweise erste Praxiserfahrung mit den Handelssystemen.",
      "keyTopics": [
        "Geduld vor und im Trade",
        "Disziplin über Motivation",
        "Rationale statt impulsive Entscheidungen",
        "Für wen Intraday (un)geeignet ist",
        "Realistische Erwartungshaltung",
        "Umgang mit Verlustphasen"
      ],
      "recommendedTutorials": [
        "4. Motivation - Selbstdisziplin, Lernbereitschaft und Durchhaltevermögen"
      ],
      "timingNote": "Begleitend über die gesamte Intraday-Welt relevant.",
      "prereqIds": [
        "intraday-marktzyklen-und-handelssessions"
      ],
      "unlocks": [
        "intraday-abschluss-intraday-welt"
      ]
    },
    {
      "id": "intraday-abschluss-intraday-welt",
      "label": "Abschluss Intraday-Welt",
      "track": "intraday",
      "group": "Intraday-Welt",
      "order": 10,
      "tier": "beide",
      "purpose": "Fasst die Inhalte der Intraday-Welt zusammen und hilft dir zu entscheiden, welchen Trading-Stil du bevorzugst.",
      "outcome": "Du hast einen klaren Überblick über das Gelernte und kannst zwischen reinem Intraday, Scalping oder einer Kombination wählen.",
      "howToStart": "Reflektiere am Ende, welcher Stil zu deiner Persönlichkeit passt, bevor du in Dominik's Edge oder Echtgeld weitergehst.",
      "prerequisites": "Alle vorherigen Module der Intraday-Welt.",
      "keyTopics": [
        "Zusammenfassung der Intraday-Welt",
        "Stil-Entscheidung (Intraday/Scalping/Mix)",
        "Spezialisierungswege",
        "Übergang zu Dominik's Edge"
      ],
      "timingNote": "Letztes Modul des ersten Kapitels, vor dem Vertiefungskapitel Dominik's Edge.",
      "prereqIds": [
        "intraday-mindset"
      ],
      "unlocks": [
        "intraday-einführung-dominiks-edge"
      ]
    },
    {
      "id": "intraday-einführung-dominiks-edge",
      "label": "Einführung Dominiks Edge",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 11,
      "tier": "beide",
      "purpose": "Stellt Dominik's Edge als vereinfachte, passive SMC-Variante mit Fokus auf höhere Zeitebenen vor - ideal, wenn dir reiner Orderflow zu komplex ist.",
      "outcome": "Du verstehst die Kernidee und Bausteine von Dominik's Edge (FVG, iFVG, Orderblocks) und wie sie sich vom klassischen SMC unterscheidet.",
      "howToStart": "Nach Abschluss der Intraday-Welt starten; zuerst die Higher-Timeframe-Logik und Kernbegriffe verinnerlichen.",
      "prerequisites": "Modul Smart Money Concept und Abschluss Intraday-Welt.",
      "keyTopics": [
        "Dominik's Edge als passive Methode",
        "Fokus auf höhere Zeitebenen",
        "Vereinfachtes SMC",
        "FVG, iFVG, Orderblocks",
        "Geeignet bei zu komplexem Orderflow",
        "SMC nur als Ergänzung"
      ],
      "timingNote": "Eröffnet das zweite Kapitel Smart Money Concept – Dominik's Edge.",
      "prereqIds": [
        "intraday-abschluss-intraday-welt"
      ],
      "unlocks": [
        "intraday-orderblöcke"
      ]
    },
    {
      "id": "intraday-orderblöcke",
      "label": "Orderblöcke",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 12,
      "tier": "beide",
      "purpose": "Erklärt Orderblocks als Preisbereiche, in denen Institutionen große Mengen an Orders platzieren - sichtbare Akkumulationszonen vor starken Bewegungen.",
      "outcome": "Du kannst Orderblocks im Chart identifizieren, einzeichnen und im Kontext als institutionelle Reaktionszonen einordnen.",
      "howToStart": "Suche Bereiche mit mehreren Kerzen im selben Preisbereich, gefolgt von einer starken Imbalance, und zeichne sie ein.",
      "prerequisites": "Einführung Dominiks Edge und SMC-Grundverständnis.",
      "keyTopics": [
        "Definition Orderblock",
        "Akkumulation vor starker Bewegung",
        "Imbalance nach dem Block",
        "Abdruck eines Big-Player-Algos",
        "Nie blind handeln",
        "Kombination mit anderen Faktoren"
      ],
      "timingNote": "Direkt nach der Einführung Dominiks Edge; Basis für Breakerblöcke.",
      "prereqIds": [
        "intraday-einführung-dominiks-edge"
      ],
      "unlocks": [
        "intraday-breakerblöcke"
      ]
    },
    {
      "id": "intraday-breakerblöcke",
      "label": "Breakerblöcke",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 13,
      "tier": "beide",
      "purpose": "Zeigt Breaker Blocks als durchgehandelte Orderblocks, die nach einem Kerzenschluss über/unter dem Block zu Umkehrzonen werden.",
      "outcome": "Du erkennst, wann ein Orderblock zum Breaker Block wird, und nutzt diese Zonen zur Identifikation von Preisumkehrungen.",
      "howToStart": "Beobachte, ob der Markt über oder unter einen eingezeichneten Orderblock schließt - dann entsteht der Breaker Block.",
      "prerequisites": "Modul Orderblöcke.",
      "keyTopics": [
        "Definition Breaker Block",
        "Durchhandeln eines Orderblocks",
        "Kerzenschluss als Bestätigung",
        "Preisumkehr identifizieren",
        "Kontextabhängige Nutzung",
        "Kombination mit Liquidität & FVG"
      ],
      "timingNote": "Baut direkt auf dem Orderblock-Modul auf.",
      "prereqIds": [
        "intraday-orderblöcke"
      ],
      "unlocks": [
        "intraday-fvg-ifvg"
      ]
    },
    {
      "id": "intraday-fvg-ifvg",
      "label": "FVG & iFVG",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 14,
      "tier": "beide",
      "purpose": "Behandelt Fair Value Gaps als inakzeptierte Low-Volume-Preisbereiche und inverse FVGs als durchgehandelte, polaritätsgewechselte Gaps.",
      "outcome": "Du erkennst relevante FVGs/iFVGs, beurteilst, ob sie verteidigt werden, und handelst sie nur im passenden Kontext.",
      "howToStart": "Identifiziere FVGs über die Drei-Kerzen-Regel und filtere konsequent die irrelevanten Gaps heraus.",
      "prerequisites": "Einführung Dominiks Edge und Orderblock-Verständnis.",
      "keyTopics": [
        "FVG = inakzeptierter Low-Volume-Bereich",
        "Drei-Kerzen-Regel",
        "iFVG durch Durchhandeln",
        "Die meisten FVGs sind irrelevant",
        "Verteidigt vs. nicht verteidigt",
        "Markt will sauber laufen (Ausgleich)"
      ],
      "recommendedTutorials": [
        "1. Was sind FVG´s",
        "FAQ Dominik - Aktueller Markteinblick"
      ],
      "timingNote": "Kernbaustein von Dominik's Edge; nach Order-/Breakerblöcken.",
      "prereqIds": [
        "intraday-breakerblöcke"
      ],
      "unlocks": [
        "intraday-liquidität"
      ]
    },
    {
      "id": "intraday-liquidität",
      "label": "Liquidität",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 15,
      "tier": "beide",
      "purpose": "Erklärt Liquidität als angesammelte Orders kleinerer Trader, die Institutionen über Stop Hunts und Liquidity Grabs gezielt abgreifen.",
      "outcome": "Du erkennst Buy-Side- und Sell-Side-Liquidität, verstehst Liquiditätsabgriffe als Entry-Bestätigung und vermeidest typische Stop-Loss-Fallen.",
      "howToStart": "Markiere Liquidität über Highs (Buy-Side) und unter Lows (Sell-Side) und achte auf den Abgriff vor der eigentlichen Bewegung.",
      "prerequisites": "Smart-Money-Concept-Grundlagen und Module Orderblöcke/FVG.",
      "keyTopics": [
        "Buy-Side vs. Sell-Side Liquidität",
        "Dump Money / angesammelte Orders",
        "Stop Hunts & Liquidity Grabs",
        "Abgriff als Entry-Bestätigung",
        "Stops nicht unter offensichtliche Schatten",
        "Bewegung startet nach dem Grab"
      ],
      "recommendedTutorials": [
        "46. Smart Money Concept - die Definition"
      ],
      "timingNote": "Zentrales Konzept; verbindet Orderblöcke, FVGs und Setups.",
      "prereqIds": [
        "intraday-fvg-ifvg"
      ],
      "unlocks": [
        "intraday-data-high-low"
      ]
    },
    {
      "id": "intraday-data-high-low",
      "label": "Data High / Low",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 16,
      "tier": "beide",
      "purpose": "Behandelt Data Highs/Lows als Hochs und Tiefs schneller Newsbewegungen, die als Magnetpunkte für spätere Ausgleichsbewegungen dienen.",
      "outcome": "Du erkennst News-getriebene Data Highs/Lows und nutzt sie als Ziel- und Magnetlevel, die oft am selben Tag abgehandelt werden.",
      "howToStart": "Markiere markante Hochs/Tiefs aus volumenarmen Newsbewegungen und erwarte deren Ausgleich, meist am selben Tag.",
      "prerequisites": "Module Liquidität und FVG sowie Verständnis fundamentaler Ereignisse.",
      "keyTopics": [
        "Data High/Low aus Newsbewegungen",
        "Volumenarme, schlechte Auktion",
        "Magnetpunkte für Ausgleich",
        "Meist Ausgleich am selben Tag",
        "Bei extremen News länger",
        "Nur in Kombination handeln"
      ],
      "recommendedTutorials": [
        "Data High&Low (Dominik Fischer)"
      ],
      "timingNote": "Nach dem Liquiditäts-Modul; ergänzt News-Kontext im Intraday.",
      "prereqIds": [
        "intraday-liquidität"
      ],
      "unlocks": [
        "intraday-vwap"
      ]
    },
    {
      "id": "intraday-vwap",
      "label": "VWAP",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 17,
      "tier": "beide",
      "purpose": "Stellt den VWAP als dynamischen Fair-Value-Indikator und institutionellen Key-Point vor, auf den viele Algorithmen reagieren.",
      "outcome": "Du nutzt den VWAP zur Bias-Bestätigung sowie als Reaktions-, Stop- und Zielpunkt im Intraday-Trading.",
      "howToStart": "Beobachte, ob der Kurs über (bullish) oder unter (bearish) dem VWAP liegt, und achte auf Reaktionen am VWAP.",
      "prerequisites": "Volumen-Grundlagen und Modul Indikatoren.",
      "keyTopics": [
        "VWAP als Fair Value / Volumengewichtung",
        "Über/unter VWAP für Bias",
        "Institutioneller Reaktionspunkt",
        "Algorithmen am VWAP",
        "VWAP als Stop & Ziel",
        "Kombination mit Struktur & Volumen"
      ],
      "recommendedTutorials": [
        "73.3 Indikatoren im Orderflow Handel - VWAP Indikator",
        "5. Basic Indikatoren - Der VWAP"
      ],
      "timingNote": "Vertieft den VWAP aus dem Indikatoren-Modul speziell für Dominik's Edge.",
      "prereqIds": [
        "intraday-data-high-low"
      ],
      "unlocks": [
        "intraday-smt"
      ]
    },
    {
      "id": "intraday-smt",
      "label": "SMT",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 18,
      "tier": "beide",
      "purpose": "Erklärt die Smart Money Technique (SMT) als Divergenz zwischen korrelierten Märkten wie NQ und ES zur zusätzlichen Bestätigung.",
      "outcome": "Du erkennst SMT-Divergenzen, wenn ein Index ein Extrem nimmt und der andere nicht, und nutzt sie als Kauf-/Verkaufssignal-Bestätigung.",
      "howToStart": "Beobachte zwei korrelierte Charts (z.B. NQ und ES) parallel und achte auf Divergenzen an Hochs/Tiefs.",
      "prerequisites": "Module Liquidität, FVG und VWAP sowie Verständnis von Korrelation.",
      "keyTopics": [
        "SMT = Smart Money Technique/Divergenz",
        "Korrelation NQ vs. ES",
        "Ein Markt nimmt Extrem, anderer nicht",
        "SMT oben = Verkäufer, unten = Käufer",
        "Nur als Zusatzbestätigung",
        "Re-Entry-Hinweise via MNQ/NQ"
      ],
      "recommendedTutorials": [
        "1. Divergenzsetup - Die Einleitung",
        "Tradeeklärung MNQ - 30.03.2026"
      ],
      "timingNote": "Fortgeschrittenes Bestätigungstool gegen Ende von Dominik's Edge.",
      "prereqIds": [
        "intraday-vwap"
      ],
      "unlocks": [
        "intraday-abschluss-dominik-s-edge"
      ]
    },
    {
      "id": "intraday-abschluss-dominik-s-edge",
      "label": "Abschluss Dominik's Edge",
      "track": "intraday",
      "group": "Smart Money Concept – Dominik's Edge",
      "order": 19,
      "tier": "beide",
      "purpose": "Fasst Dominik's Edge zusammen und zeigt, wie du alle Bausteine (FVG, iFVG, Orderblocks, Liquidität, VWAP, SMT) im Chart zu einem Bild kombinierst.",
      "outcome": "Du kannst die Einzelkonzepte von Dominik's Edge integriert anwenden und weißt, wie du danach in Echtgeld und Spezialisierung weitergehst.",
      "howToStart": "Übe die Zusammenführung aller Tools an realen Charts und entscheide, ob du Dominik's Edge als Hauptstil oder als Ergänzung nutzt.",
      "prerequisites": "Alle vorherigen Module von Dominik's Edge.",
      "keyTopics": [
        "Zusammenführung aller SMC-Tools",
        "Puzzle aus FVG, OB, Liquidität, VWAP, SMT",
        "Nie isolierte Anwendung",
        "Stil-Entscheidung",
        "Übergang zu Echtgeld/Spezialisierung"
      ],
      "timingNote": "Letztes Modul der Intraday-Welt; danach geht es Richtung Echtgeld bzw. Researchwelt.",
      "prereqIds": [
        "intraday-smt"
      ],
      "unlocks": [
        "finale-einführung-research"
      ]
    },
    {
      "id": "bias-technik-tradingview",
      "label": "Technik (TradingView)",
      "track": "bias",
      "group": "Bias",
      "order": 1,
      "tier": "beide",
      "lessonCount": 22,
      "purpose": "Bringt dir das technische Werkzeug bei: Wie du TradingView richtig einrichtest und bedienst, damit du sauber für die Bias-Analyse arbeiten kannst.",
      "outcome": "Du kannst dein Chart-Setup aufsetzen, Tools/Indikatoren bedienen und bist technisch bereit für das eigentliche Bias-Training.",
      "howToStart": "Direkt zu Beginn der Bias-Welt durchgehen, da es die technische Grundlage für alle weiteren Module legt.",
      "prerequisites": "Keine besonderen Voraussetzungen, ein TradingView-Account genügt.",
      "keyTopics": [
        "TradingView-Setup",
        "Chart-Einstellungen",
        "Werkzeuge & Zeichentools",
        "Indikatoren einbinden",
        "Arbeits-Layout für Bias"
      ],
      "recommendedTutorials": [
        "TradingView-Tutorials",
        "Bookmap-/ATAS-Tutorials",
        "Trade-Tracer-Software"
      ],
      "timingNote": "Als erstes Modul der Bias-Welt anschauen; reine Aufzeichnung, kein Live-Termin nötig.",
      "unlocks": [
        "bias-price-action-bias"
      ],
      "prereqIds": [
        "fundament-plattformen"
      ]
    },
    {
      "id": "bias-price-action-bias",
      "label": "Price Action (BIAS)",
      "track": "bias",
      "group": "Bias",
      "order": 2,
      "tier": "beide",
      "lessonCount": 78,
      "purpose": "Lehrt das Lesen der übergeordneten Marktstruktur per Price Action, um zu bestimmen, wo der Markt herkommt und in welcher Phase er sich befindet.",
      "outcome": "Du erkennst die Marktphase und die Position in der übergeordneten Struktur und kannst daraus eine Long-, Short- oder Range-Tendenz ableiten.",
      "howToStart": "Nach dem Technik-Modul beginnen, da Price Action das strukturelle Rückgrat der Bias-Analyse ist.",
      "prerequisites": "Technik (TradingView) abgeschlossen; charttechnisches Grundverständnis hilfreich.",
      "keyTopics": [
        "Marktstruktur lesen",
        "Marktphasen",
        "Übergeordnete Struktur",
        "Trend vs. Range",
        "Strukturpunkte"
      ],
      "recommendedTutorials": [
        "Praxisbeispiel - Verlaufs und Bias Analyse (Reihe, u.a. 'Decken und Bodenbildungen', 'Komplett-Analyse', 'Schwierige BIAS Switches')",
        "BIAS Praxisbeispiel - Locations bestimmen (Alex Waldbauer)"
      ],
      "timingNote": "Umfangreiches Modul (78 Lektionen) - in Ruhe und in Reihenfolge durcharbeiten. Aufzeichnung.",
      "prereqIds": [
        "bias-technik-tradingview"
      ],
      "unlocks": [
        "bias-volumen-bias"
      ]
    },
    {
      "id": "bias-volumen-bias",
      "label": "Volumen (BIAS)",
      "track": "bias",
      "group": "Bias",
      "order": 3,
      "tier": "beide",
      "lessonCount": 30,
      "purpose": "Zeigt, wie du über Volumenprofil und VWAP erkennst, wo fair gehandelt wurde und wohin sich das Handelsinteresse verlagert.",
      "outcome": "Du kannst akzeptierte vs. nicht-akzeptierte Preisbereiche unterscheiden und über Volumenverlagerung/VWAP eine bullische oder bärische Tendenz bestimmen.",
      "howToStart": "Im Anschluss an Price Action starten, um die Strukturanalyse mit Volumen zu untermauern.",
      "prerequisites": "Price Action (BIAS) abgeschlossen.",
      "keyTopics": [
        "Volumenprofil",
        "Preisakzeptanz vs. -inakzeptanz",
        "VWAP",
        "Volumenbergkanten",
        "Volumenverlagerung & -kompression",
        "Auktionsqualität"
      ],
      "timingNote": "Aufzeichnung; eng mit dem Handelssessions-Modul verzahnt anwenden.",
      "prereqIds": [
        "bias-price-action-bias"
      ],
      "unlocks": [
        "bias-handelssessions-bias"
      ]
    },
    {
      "id": "bias-handelssessions-bias",
      "label": "Handelssessions (BIAS)",
      "track": "bias",
      "group": "Bias",
      "order": 4,
      "tier": "beide",
      "lessonCount": 20,
      "purpose": "Erklärt den zeitlichen Kontext: Wie Asia-, EU- und US-Session aufeinander aufbauen und den Tages-Bias prägen.",
      "outcome": "Du kannst Bewegungen ihrer Session zuordnen, deren Tragfähigkeit bewerten und erkennen, wann die US-Session den Bias bestätigt oder kippt.",
      "howToStart": "Nach dem Volumen-Modul; betrachte Sessions immer als Ganzes, nicht isoliert.",
      "prerequisites": "Volumen (BIAS) und Price Action (BIAS) empfohlen.",
      "keyTopics": [
        "Asia/EU/US-Session",
        "Session-Flow",
        "Sessions als Strukturgeber",
        "Bias-Switch in US-Session",
        "Range- vs. Trend-Session"
      ],
      "timingNote": "Aufzeichnung; die Session-Logik zeigt sich besonders gut in den Mastermind-Live-Tradings.",
      "prereqIds": [
        "bias-volumen-bias"
      ],
      "unlocks": [
        "bias-tagesrange"
      ]
    },
    {
      "id": "bias-tagesrange",
      "label": "Tagesrange",
      "track": "bias",
      "group": "Bias",
      "order": 5,
      "tier": "beide",
      "lessonCount": 17,
      "purpose": "Vermittelt, wie viel Bewegung an einem typischen Tag realistisch ist und wie Inside/Outside Days die Erwartung formen.",
      "outcome": "Du kannst über ATR und Vortagesrange einschätzen, ob der Markt ruhig oder aktiv ist und wie hoch die Ausbruchs- bzw. Korrekturwahrscheinlichkeit ist.",
      "howToStart": "Begleitend zur Sessions-Analyse durchgehen, um Bewegungspotenzial pro Tag einzuordnen.",
      "prerequisites": "Average True Range aus dem Fundament hilfreich.",
      "keyTopics": [
        "Average True Range (ATR)",
        "Inside Day",
        "Outside Day",
        "Volatilitätseinschätzung",
        "Akkumulation vs. Preisfindung"
      ],
      "recommendedTutorials": [
        "ATR-Indikator in TradingView",
        "BIAS Praxisbeispiel - Tagesrange"
      ],
      "timingNote": "Kurzes Modul (17 Lektionen); Aufzeichnung.",
      "prereqIds": [
        "bias-handelssessions-bias"
      ],
      "unlocks": [
        "bias-marktphänomene-fundamentale-ereignisse"
      ]
    },
    {
      "id": "bias-marktphänomene-fundamentale-ereignisse",
      "label": "Marktphänomene & fundamentale Ereignisse",
      "track": "bias",
      "group": "Bias",
      "order": 6,
      "tier": "beide",
      "lessonCount": 8,
      "purpose": "Ordnet makroökonomische Umstände und besondere Marktphänomene (z.B. saisonale Effekte) in die Bias-Bestimmung ein.",
      "outcome": "Du berücksichtigst fundamentale Ereignisse und wiederkehrende Phänomene, um deine Tages-Erwartung realistisch zu kalibrieren.",
      "howToStart": "Nach den Kern-Analysemodulen durchgehen, um den fundamentalen Rahmen zu ergänzen.",
      "prerequisites": "Grundlegende Bias-Module empfohlen.",
      "keyTopics": [
        "Makroökonomische Umstände",
        "Fundamentale Ereignisse",
        "Saisonale Marktphänomene",
        "Erwartungshaltung",
        "Kontext-Einordnung"
      ],
      "recommendedTutorials": [
        "BIAS Praxisbeispiel - News Charakteristik",
        "Bias Charakteristik 19/21"
      ],
      "timingNote": "Kompaktes Modul (8 Lektionen); Aufzeichnung.",
      "prereqIds": [
        "bias-tagesrange"
      ],
      "unlocks": [
        "bias-bias-charakteristiken"
      ]
    },
    {
      "id": "bias-bias-charakteristiken",
      "label": "Bias-Charakteristiken",
      "track": "bias",
      "group": "Bias",
      "order": 7,
      "tier": "beide",
      "lessonCount": 140,
      "purpose": "Das Herzstück der Ausbildung: wiederkehrende, richtungsneutrale Verhaltensmuster des Marktes und ihre Bias-Implikation.",
      "outcome": "Du erkennst dutzende Markt-Charakteristiken (z.B. Stabilisierung auf höheren Preisen, niedrige Volatilität nach Abgriff) und leitest daraus objektiv die wahrscheinliche Richtung ab.",
      "howToStart": "Erst nach den Analysemodulen starten, da hier alles zusammenläuft; mit den ersten Charakteristiken beginnen und progressiv aufbauen.",
      "prerequisites": "Price Action, Volumen und Sessions (BIAS) abgeschlossen.",
      "keyTopics": [
        "Trendig vs. rangig",
        "Impulsiv vs. kontrolliert",
        "Stabilisierung über Strukturpunkt",
        "Höhere Tiefs / Kaufdruck",
        "Volatilität nach Liquiditätsabgriff",
        "Bias-Implikation pro Muster"
      ],
      "recommendedTutorials": [
        "BIAS Webinar (April/Mai 2026)",
        "Praxisbeispiele Alex Waldbauer"
      ],
      "timingNote": "Größtes Modul (140 Lektionen / 100+ Lektionen Kern) - nimm dir viel Zeit. Aufzeichnung.",
      "prereqIds": [
        "bias-marktphänomene-fundamentale-ereignisse"
      ],
      "unlocks": [
        "bias-locations-key-levels-alarme"
      ]
    },
    {
      "id": "bias-locations-key-levels-alarme",
      "label": "Locations, Key Levels & Alarme",
      "track": "bias",
      "group": "Bias",
      "order": 8,
      "tier": "beide",
      "lessonCount": 29,
      "purpose": "Definiert die entscheidenden Preisbereiche (Locations), die stärksten davon (Key Levels) und wie du Alarme dafür setzt.",
      "outcome": "Du markierst relevante Reaktions- und Entscheidungszonen, erkennst Reaktionen vs. Bias-Switches an Key Levels und wirst per Alarm rechtzeitig informiert.",
      "howToStart": "Parallel zu den Charakteristiken einsetzen, um die Bias an konkreten Preiszonen festzumachen.",
      "prerequisites": "Volumen und Price Action (BIAS) empfohlen.",
      "keyTopics": [
        "Locations",
        "Key Levels",
        "Reaktion vs. Bias-Switch",
        "Alte vs. neue Akzeptanz",
        "Alarme setzen",
        "Zusammenspiel mit Bias"
      ],
      "timingNote": "Aufzeichnung; mehrere Praxisbeispiele zum Locations-Bestimmen enthalten.",
      "prereqIds": [
        "bias-bias-charakteristiken"
      ],
      "unlocks": [
        "bias-gewichtung-vorgewichtung-der-faktoren"
      ]
    },
    {
      "id": "bias-gewichtung-vorgewichtung-der-faktoren",
      "label": "Gewichtung & Vorgewichtung der Faktoren",
      "track": "bias",
      "group": "Bias",
      "order": 9,
      "tier": "beide",
      "lessonCount": 14,
      "purpose": "Lehrt, wie du die einzelnen Bias-Faktoren gewichtest und vorgewichtest, damit am Ende eine klare Richtung entsteht.",
      "outcome": "Du kannst Faktoren priorisieren und erkennst: Wird eine Seite unwahrscheinlicher, spricht das automatisch für die Gegenseite - so vermeidest du 50:50-Situationen.",
      "howToStart": "Nach den Charakteristiken und Locations durchgehen, um die Einzelteile zu einer Entscheidung zu bündeln.",
      "prerequisites": "Bias-Charakteristiken und Locations/Key Levels empfohlen.",
      "keyTopics": [
        "Faktor-Gewichtung",
        "Vorgewichtung",
        "Trend- vs. Range- vs. Gegen-Bias",
        "Wahrscheinlichkeitsverschiebung",
        "50:50 vermeiden"
      ],
      "recommendedTutorials": [
        "007 Location, Key Levels & Alarme",
        "028 Volumen - Bias-Gewichtung",
        "FAQ 09. Dezember (4 Kernfaktoren)"
      ],
      "timingNote": "Kompaktes Modul (14 Lektionen); Aufzeichnung.",
      "prereqIds": [
        "bias-locations-key-levels-alarme"
      ],
      "unlocks": [
        "bias-das-bias-system-v1"
      ]
    },
    {
      "id": "bias-das-bias-system-v1",
      "label": "Das Bias-System v1",
      "track": "bias",
      "group": "Bias",
      "order": 10,
      "tier": "beide",
      "lessonCount": 24,
      "purpose": "Die erste, strukturierte Systemversion, die alle Bausteine in einen festen Analyse-Ablauf gießt.",
      "outcome": "Du kannst eine Bias nach einem festen, replizierbaren Schema erstellen, statt intuitiv zu raten.",
      "howToStart": "Nach Gewichtung durchgehen; v1 als Grundgerüst verstehen, bevor du zu v2 gehst.",
      "prerequisites": "Alle vorherigen Bias-Analysemodule.",
      "keyTopics": [
        "Strukturierter Analyse-Ablauf",
        "Signalkette Location→Kontext→Richtung",
        "Replizierbarkeit",
        "Trade Management Basis"
      ],
      "recommendedTutorials": [
        "Launch Webinar BIAS Mastery",
        "BIAS Webinare (wöchentlich)"
      ],
      "timingNote": "Aufzeichnung; Grundlage für die spätere v2.",
      "prereqIds": [
        "bias-gewichtung-vorgewichtung-der-faktoren"
      ],
      "unlocks": [
        "bias-praxisteil-der-bias-analyse"
      ]
    },
    {
      "id": "bias-praxisteil-der-bias-analyse",
      "label": "Praxisteil der Bias-Analyse",
      "track": "bias",
      "group": "Bias",
      "order": 11,
      "tier": "beide",
      "lessonCount": 45,
      "purpose": "Übt die tägliche Bias-Routine an echten Marktbeispielen, damit Theorie zur Gewohnheit wird.",
      "outcome": "Du beherrschst die tägliche Vorbereitung (Wo kommt der Markt her? Welche Phase? Welche Locations?) und triffst diszipliniert vor dem Trading deine Einschätzung.",
      "howToStart": "Begleitend zu Bias-System v1 üben; mehrere Durchläufe machen, bevor du live anwendest.",
      "prerequisites": "Bias-System v1 empfohlen.",
      "keyTopics": [
        "Tägliche Routine & Disziplin",
        "Marktherkunft bestimmen",
        "Locations bestimmen",
        "High-Volume-Beispiele",
        "Wegweiser-Funktion der Bias"
      ],
      "timingNote": "Aufzeichnung; viele Praxisbeispiele - aktiv mitanalysieren statt nur zuschauen.",
      "prereqIds": [
        "bias-das-bias-system-v1"
      ],
      "unlocks": [
        "bias-das-bias-system-v2"
      ]
    },
    {
      "id": "bias-das-bias-system-v2",
      "label": "Das Bias-System v2",
      "track": "bias",
      "group": "Bias",
      "order": 12,
      "tier": "beide",
      "lessonCount": 54,
      "purpose": "Die überarbeitete, fortgeschrittene Systemversion mit verfeinertem Ablauf und Trade-Management-Komponenten.",
      "outcome": "Du wendest die aktuellste, ausgereifteste Form des Bias-Systems an - inklusive Buffer-Methode und Money-/Risk-Management.",
      "howToStart": "Nach v1 und ausreichend Praxis durchgehen; v2 baut direkt auf v1 auf.",
      "prerequisites": "Bias-System v1 und Praxisteil empfohlen.",
      "keyTopics": [
        "Verfeinerter Analyse-Ablauf",
        "Buffer-Methode",
        "Money- & Risk-Management",
        "Compounding",
        "Trade Management"
      ],
      "recommendedTutorials": [
        "Launch Webinar BIAS Mastery",
        "BIAS Webinare (wöchentlich)"
      ],
      "timingNote": "Umfangreiches Modul (54 Lektionen); Aufzeichnung.",
      "prereqIds": [
        "bias-praxisteil-der-bias-analyse"
      ],
      "unlocks": [
        "bias-anwendung-des-bias-systems-in-der-praxis"
      ]
    },
    {
      "id": "bias-anwendung-des-bias-systems-in-der-praxis",
      "label": "Anwendung des Bias-Systems in der Praxis",
      "track": "bias",
      "group": "Bias",
      "order": 13,
      "tier": "beide",
      "purpose": "Integriert das fertige Bias-System in den täglichen Live-Handel und verbindet es mit Handelsansätzen.",
      "outcome": "Du kannst deine tägliche Bias erstellen und sie zielgerichtet in echte Trade-Entscheidungen übersetzen, um Gewinne zu maximieren und Verluste zu begrenzen.",
      "howToStart": "Erst nach genügend Übung mit v2 in den Live-Handel überführen, um Verunsicherung zu vermeiden.",
      "prerequisites": "Bias-System v2 abgeschlossen.",
      "keyTopics": [
        "Integration in den Handel",
        "Kombination mit Setups",
        "Replizierbare Analyse",
        "Live-Anwendung",
        "Disziplinierte Umsetzung"
      ],
      "timingNote": "Aufzeichnung; ideal ergänzt durch die Mastermind-Live-Tradings.",
      "prereqIds": [
        "bias-das-bias-system-v2"
      ],
      "unlocks": [
        "bias-schluss"
      ]
    },
    {
      "id": "bias-schluss",
      "label": "Schluss",
      "track": "bias",
      "group": "Bias",
      "order": 14,
      "tier": "beide",
      "purpose": "Schließt die Bias-Ausbildung ab und ordnet das Gelernte in den weiteren Trading-Weg ein.",
      "outcome": "Du hast einen klaren Überblick über das gesamte Bias-Konzept und weißt, wie du es eigenständig und replizierbar über Jahre anwendest.",
      "howToStart": "Als letztes Modul der Bias-Welt nach der praktischen Anwendung anschauen.",
      "prerequisites": "Alle vorherigen Bias-Module.",
      "keyTopics": [
        "Zusammenfassung",
        "Nächste Schritte",
        "Langfristige Anwendung",
        "Replizierbarkeit"
      ],
      "timingNote": "Abschlussmodul; Aufzeichnung.",
      "prereqIds": [
        "bias-anwendung-des-bias-systems-in-der-praxis"
      ],
      "unlocks": [
        "finale-einführung-research"
      ]
    },
    {
      "id": "finale-einführung-research",
      "label": "Einführung Research",
      "track": "finale",
      "group": "Researchwelt",
      "order": 1,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Verstehen, was Research im Trading ist und warum es dich sicherer und emotionsloser macht.",
      "outcome": "Du kennst den Unterschied zwischen Research (Ideen entwickeln) und Backtesting (Ideen validieren) und weißt, wie du systematisch arbeitest.",
      "howToStart": "Ganz am Ende der Ausbildung, wenn alle Inhalte sitzen; mit sauberem Trading-Journal als Basis starten.",
      "prerequisites": "Komplettes Fundament und der gewählte Weg (Scalping/Intraday/Bias) abgeschlossen.",
      "keyTopics": [
        "Was ist Research",
        "Research vs. Backtesting",
        "Trading-Journal pflegen",
        "Marktdynamiken verinnerlichen",
        "ehrliche, realistische Szenarien",
        "fortlaufender Prozess"
      ],
      "recommendedTutorials": [
        "2.5 Die Phasen der Ausbildung - Die Festigung - Phasen & Research"
      ],
      "timingNote": "Finale Phase, ganz am Ende - die gemeinsame Researchwelt für alle Wege.",
      "unlocks": [
        "finale-research-orderflow"
      ],
      "prereqIds": [
        "scalping-die-skalierung",
        "intraday-abschluss-dominik-s-edge",
        "bias-schluss"
      ]
    },
    {
      "id": "finale-research-orderflow",
      "label": "Research Orderflow",
      "track": "finale",
      "group": "Researchwelt",
      "order": 2,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Die eigene Orderflow-Wahrnehmung durch systematische Beobachtung schärfen.",
      "outcome": "Du sammelst und kategorisierst Orderflow-Beobachtungen, um Muster in Bewegungen und Konsolidierungen sicher zu erkennen.",
      "howToStart": "In der Finalphase; einen eigenen Research-Ordner anlegen und täglich auffällige Orderflow-Verläufe festhalten.",
      "prerequisites": "Orderflow-Grundlagen aus dem jeweiligen Weg.",
      "keyTopics": [
        "organisierte Datensammlung",
        "tägliche Marktanalyse",
        "Cluster & Anomalien",
        "Liquiditätslevel",
        "Velocity-Muster",
        "Gesamtpaket statt Einzelzahlen"
      ],
      "timingNote": "Teil der Researchwelt ganz am Ende; aufbauend auf den Orderflow-Modulen.",
      "prereqIds": [
        "finale-einführung-research"
      ],
      "unlocks": [
        "finale-research-im-fpc"
      ]
    },
    {
      "id": "finale-research-im-fpc",
      "label": "Research im FPC",
      "track": "finale",
      "group": "Researchwelt",
      "order": 3,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Footprint-Chart-Muster gezielt erforschen, um tief in einzelne Kerzen hineinzusehen.",
      "outcome": "Du analysierst Imbalances, finished/unfinished Auctions und Bid/Ask-Verhältnisse und legst eine eigene FPC-Research-Bibliothek an.",
      "howToStart": "In der Finalphase; mehrere Handelstage in den Footprint laden und markante Tage detailliert auswerten.",
      "prerequisites": "Footprint-Grundlagen (FPC) und Research Orderflow.",
      "keyTopics": [
        "Research-Ordner für FPC",
        "in Kerzen hineinzoomen",
        "Imbalances & Stacked Imbalances",
        "finished/unfinished Auctions",
        "Bid/Ask-Volumenverhältnis",
        "Volumenkompression"
      ],
      "recommendedTutorials": [
        "13.4 Der Footprintchart - Die Einleitung Processing"
      ],
      "timingNote": "Finalphase; der Footprint wird von unten links nach oben rechts gelesen.",
      "prereqIds": [
        "finale-research-orderflow"
      ],
      "unlocks": [
        "finale-research-der-struktur"
      ]
    },
    {
      "id": "finale-research-der-struktur",
      "label": "Research der Struktur",
      "track": "finale",
      "group": "Researchwelt",
      "order": 4,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Marktstruktur über historische Daten testen, um die Logik dahinter zu festigen.",
      "outcome": "Du erkennst, wie Strukturpunkte und Phasen sich verhalten, und verkürzt den Weg zwischen Sehen und Umsetzen.",
      "howToStart": "In der Finalphase; per Replay-Trading (z.B. TradingView) Support/Widerstand und Absorptionen durchgehen.",
      "prerequisites": "Price Action, Volumen, Kontext.",
      "keyTopics": [
        "Strukturpunkte testen",
        "Replay-Trading",
        "Support/Widerstand",
        "Absorption an Bergkanten",
        "Phasen-Spezifität",
        "intuitives Erkennen"
      ],
      "recommendedTutorials": [
        "2.5 Die Phasen der Ausbildung - Die Festigung - Phasen & Research"
      ],
      "timingNote": "Finalphase; kontinuierlicher, mehrmonatiger Prozess.",
      "prereqIds": [
        "finale-research-im-fpc"
      ],
      "unlocks": [
        "finale-research-der-handelsansätze"
      ]
    },
    {
      "id": "finale-research-der-handelsansätze",
      "label": "Research der Handelsansätze",
      "track": "finale",
      "group": "Researchwelt",
      "order": 5,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Die eigenen Setups über verschiedene Marktphasen hinweg validieren.",
      "outcome": "Du testest Setups umfassend, erkennst, in welchen Phasen sie funktionieren, und verwirfst, was nicht trägt.",
      "howToStart": "In der Finalphase; Ziel des Setups definieren (Scalping/Intraday/Swing) und über viele Tage durchtesten.",
      "prerequisites": "Handelsansätze/Setups aus dem gewählten Weg.",
      "keyTopics": [
        "Zieldefinition des Setups",
        "umfangreiches Testen",
        "Marktphasen-Spezifität",
        "Regelwerk entwickeln",
        "realistische Erwartung (vieles scheitert)",
        "längster Teil der Setup-Erstellung"
      ],
      "recommendedTutorials": [
        "Entwicklung Tradingsetup",
        "2.5 Die Phasen der Ausbildung - Die Festigung"
      ],
      "timingNote": "Finalphase; rechne damit, dass viele Setups nicht oder nur in bestimmten Phasen funktionieren.",
      "prereqIds": [
        "finale-research-der-struktur"
      ],
      "unlocks": [
        "finale-research-des-managements"
      ]
    },
    {
      "id": "finale-research-des-managements",
      "label": "Research des Managements",
      "track": "finale",
      "group": "Researchwelt",
      "order": 6,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Das eigene Trademanagement (Stops, Ziele, Position) datenbasiert überprüfen und verbessern.",
      "outcome": "Du validierst dein Management über Statistik und Replay und passt es an die Marktlogik an.",
      "howToStart": "In der Finalphase; an historischen Trades durchspielen, wie unterschiedliches Management das Ergebnis verändert hätte.",
      "prerequisites": "Management-Module des gewählten Weges; ATR-Verständnis.",
      "keyTopics": [
        "Management statistisch testen",
        "Stop-Loss-Logik",
        "Take-Profit-Strecken",
        "Replay-Auswertung",
        "Anpassung an Marktphase",
        "mind. 30 Min. tägliche Festigung"
      ],
      "recommendedTutorials": [
        "2.5 Die Phasen der Ausbildung - Die Festigung - Phasen & Research"
      ],
      "timingNote": "Finalphase; tägliche, kontinuierliche Festigung ist entscheidend.",
      "prereqIds": [
        "finale-research-der-handelsansätze"
      ],
      "unlocks": [
        "finale-research-der-bias"
      ]
    },
    {
      "id": "finale-research-der-bias",
      "label": "Research der Bias",
      "track": "finale",
      "group": "Researchwelt",
      "order": 7,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Die eigene Bias-Treffsicherheit durch systematisches Research erhöhen.",
      "outcome": "Du erstellst replizierbare Bias-Analysen und beantwortest konsistent die Kernfragen zu Herkunft, Phase und Position des Marktes.",
      "howToStart": "In der Finalphase; täglich eine vollständige Bias-Analyse erstellen und gegen das tatsächliche Ergebnis prüfen.",
      "prerequisites": "Bias-Grundlagen; Volumen, Struktur, Kontext.",
      "keyTopics": [
        "Bias-Treffsicherheit erforschen",
        "Volumenverlagerung & Cashflow",
        "Marktstruktur & Kontext",
        "die 4 Kernfragen",
        "replizierbare Analysen",
        "Bias mit Setups kombinieren"
      ],
      "recommendedTutorials": [
        "002 Einführung in die Bias - Was ist die Bias"
      ],
      "timingNote": "Finalphase; 'die Bias ist umso klarer, je mehr du researchst'.",
      "prereqIds": [
        "finale-research-des-managements"
      ],
      "unlocks": [
        "finale-zusatzmodul-erweiterte-inhalte"
      ]
    },
    {
      "id": "finale-zusatzmodul-erweiterte-inhalte",
      "label": "Zusatzmodul – Erweiterte Inhalte",
      "track": "finale",
      "group": "Researchwelt",
      "order": 8,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Vertiefende Zusatzinhalte und Spezialthemen, die über den Kern-Research hinausgehen.",
      "outcome": "Du ergänzt dein Wissen um erweiterte Themen und schließt verbleibende Lücken vor dem Abschluss.",
      "howToStart": "Am Ende der Researchwelt; gezielt die Themen vertiefen, die für deinen Weg relevant sind.",
      "prerequisites": "Die vorherigen Research-Module.",
      "keyTopics": [
        "erweiterte/vertiefende Inhalte",
        "Spezialthemen",
        "Lückenschluss",
        "individuelle Vertiefung"
      ],
      "timingNote": "Optionales/ergänzendes Modul in der finalen Phase, kurz vor dem Abschluss.",
      "prereqIds": [
        "finale-research-der-bias"
      ],
      "unlocks": [
        "finale-abschluss-meine-worte-an-dich"
      ]
    },
    {
      "id": "finale-abschluss-meine-worte-an-dich",
      "label": "Abschluss – Meine Worte an dich",
      "track": "finale",
      "group": "Researchwelt",
      "order": 9,
      "tier": "beide",
      "comingSoon": true,
      "purpose": "Persönliche Abschlussworte als Motivation und Orientierung für den weiteren Weg.",
      "outcome": "Du gehst mit klarer Haltung in die eigenständige Umsetzung: kontinuierlich dranbleiben, Research nie aufhören.",
      "howToStart": "Ganz am Ende der Researchwelt anschauen, bevor du in die volle Eigenständigkeit gehst.",
      "prerequisites": "Alle Research-Module.",
      "keyTopics": [
        "persönliche Abschlussworte",
        "Motivation & Haltung",
        "Eigenständigkeit",
        "kontinuierliches Research",
        "Disziplin & Durchhaltevermögen"
      ],
      "timingNote": "Vorletztes Modul der Finalphase - emotionaler Abschluss vor dem finalen Abschluss.",
      "prereqIds": [
        "finale-zusatzmodul-erweiterte-inhalte"
      ],
      "unlocks": [
        "finale-finaler-abschluss-der-ausbildung"
      ]
    },
    {
      "id": "finale-finaler-abschluss-der-ausbildung",
      "label": "Finaler Abschluss der Ausbildung",
      "track": "finale",
      "group": "Abschluss",
      "order": 10,
      "tier": "beide",
      "purpose": "Der formale Abschluss der gesamten Ausbildung und Übergang in die eigenständige Trading-Praxis.",
      "outcome": "Du hast alle Welten durchlaufen und bist bereit, eigenständig und diszipliniert mit deiner Edge zu traden.",
      "howToStart": "Als allerletztes Modul, nachdem alle vorherigen Inhalte und das Research abgeschlossen sind.",
      "prerequisites": "Komplette Ausbildung inkl. Fundament, gewähltem Weg und Researchwelt.",
      "keyTopics": [
        "formaler Abschluss",
        "Zusammenführung aller Welten",
        "Übergang in die Praxis",
        "eigenständiges Trading",
        "langfristige Disziplin"
      ],
      "timingNote": "Das allerletzte Modul der gesamten Ausbildung - der gemeinsame Endpunkt aller Wege.",
      "prereqIds": [
        "finale-abschluss-meine-worte-an-dich"
      ]
    },
    {
      "id": "mastermind-sonntags-sonderwebinare",
      "label": "Sonntags-Sonderwebinare",
      "track": "mastermind",
      "group": "Mastermind",
      "order": 1,
      "tier": "mastermind",
      "purpose": "Sonntägliche Sonder-Webinare der Mastermind, die aktuelle Themen, Marktvorbereitung oder Schwerpunkt-Inhalte vertiefen.",
      "outcome": "Du startest mit frischem Marktverständnis und vertieftem Wissen in die neue Handelswoche.",
      "howToStart": "Termine im Mastermind-Ankündigungskanal/Kalender prüfen und per Zoom registrieren.",
      "prerequisites": "Mastermind-Zugang.",
      "keyTopics": [
        "Sonntags-Webinare",
        "Wochenvorbereitung",
        "Schwerpunktthemen",
        "Marktausblick"
      ],
      "timingNote": "Sonntags; live über Zoom oder als Aufzeichnung im Mastermind-Bereich - live empfehlenswert für Fragen.",
      "unlocks": [
        "mastermind-wöchentliche-live-tradings"
      ]
    },
    {
      "id": "mastermind-wöchentliche-live-tradings",
      "label": "Wöchentliche Live-Tradings",
      "track": "mastermind",
      "group": "Mastermind",
      "order": 2,
      "tier": "mastermind",
      "purpose": "Regelmäßige Live-Trading-Sessions, in denen Kaan/das Team Theorie in Echtzeit am Markt umsetzen.",
      "outcome": "Du siehst die Bias- und Marktanalyse live in Aktion und hebst dein Marktverständnis durch direkte Fachfragen auf das nächste Level.",
      "howToStart": "Termine im Mastermind-Kalender prüfen und live per Zoom dazuschalten.",
      "prerequisites": "Mastermind-Zugang; Bias-Grundlagen helfen beim Mitverfolgen.",
      "keyTopics": [
        "Live-Marktanalyse",
        "Echtzeit-Umsetzung",
        "Fachfragen stellen",
        "Footprint-/Analyse-Chart",
        "Theorie in Praxis"
      ],
      "timingNote": "Live-Teilnahme ausdrücklich empfohlen (Fragen direkt möglich); Aufzeichnungen vorhanden, aber live bringt am meisten.",
      "prereqIds": [
        "mastermind-sonntags-sonderwebinare"
      ],
      "unlocks": [
        "mastermind-faq-calls-open-floor"
      ]
    },
    {
      "id": "mastermind-faq-calls-open-floor",
      "label": "FAQ-Calls / Open Floor",
      "track": "mastermind",
      "group": "Mastermind",
      "order": 3,
      "tier": "mastermind",
      "purpose": "Offene Frage-Antwort-Calls (Open Floor), in denen alle Fragen rund um die Ausbildung geklärt werden.",
      "outcome": "Du bekommst deine individuellen Fragen direkt beantwortet und räumst Verständnislücken aus.",
      "howToStart": "Open-Floor-Termin (i.d.R. monatlich) im Ankündigungskanal abpassen und mit eigenen Fragen erscheinen.",
      "prerequisites": "Mastermind-Zugang.",
      "keyTopics": [
        "FAQ-Webinare",
        "Open Floor",
        "Offene Q&A",
        "Individuelle Fragen",
        "Mentorcall"
      ],
      "timingNote": "Open Floor meist einmal monatlich; live teilnehmen ist sinnvoll, um eigene Fragen zu stellen - sonst Aufzeichnung.",
      "prereqIds": [
        "mastermind-wöchentliche-live-tradings"
      ],
      "unlocks": [
        "mastermind-special-events"
      ]
    },
    {
      "id": "mastermind-special-events",
      "label": "Special Events",
      "track": "mastermind",
      "group": "Mastermind",
      "order": 4,
      "tier": "mastermind",
      "purpose": "Besondere, unregelmäßige Mastermind-Events zu Sonderthemen, Tools oder spontanen Trainings.",
      "outcome": "Du erhältst Zusatzwissen und Impulse über den Standard-Lehrplan hinaus.",
      "howToStart": "Im Mastermind-Ankündigungskanal nach angekündigten Special Events Ausschau halten.",
      "prerequisites": "Mastermind-Zugang.",
      "keyTopics": [
        "Sonder-Events",
        "Spontane Trainings",
        "Tool-/Bookmap-Webinare",
        "Zusatzthemen"
      ],
      "timingNote": "Termine flexibel und spontan - Kalender im Auge behalten; teils nur live, Aufzeichnungen je nach Event.",
      "prereqIds": [
        "mastermind-faq-calls-open-floor"
      ],
      "unlocks": [
        "mastermind-footprint-workshop"
      ]
    },
    {
      "id": "mastermind-footprint-workshop",
      "label": "Footprint-Workshop",
      "track": "mastermind",
      "group": "Mastermind",
      "order": 5,
      "tier": "mastermind",
      "purpose": "Workshop rund um den Footprint-Chart, in dem das Lesen von Orderflow am Footprint geübt wird.",
      "outcome": "Du lernst, einen Footprint-Chart neben dem Analyse-Chart zu nutzen und Orderflow-Signale für deine Entscheidungen zu lesen.",
      "howToStart": "Ankündigung des Footprint-Workshops im Mastermind-Bereich abwarten und teilnehmen.",
      "prerequisites": "Mastermind-Zugang; Grundverständnis von Volumen hilfreich.",
      "keyTopics": [
        "Footprint-Chart",
        "Orderflow lesen",
        "Footprint + Analyse-Chart",
        "Live-Footprint-Trading"
      ],
      "recommendedTutorials": [
        "Handelsverlauf-Research mit der Wall (Random-Tag-Methode)",
        "Bookmap Replay für Velocity"
      ],
      "timingNote": "Findet teils im Rahmen eines Freitags-Footprint-Live-Tradings statt; live empfehlenswert, Aufzeichnung im Mastermind-Bereich.",
      "prereqIds": [
        "mastermind-special-events"
      ],
      "unlocks": [
        "mastermind-live-trading-mastermind"
      ]
    },
    {
      "id": "mastermind-live-trading-mastermind",
      "label": "Live Trading Mastermind",
      "track": "mastermind",
      "group": "Mastermind",
      "order": 6,
      "tier": "mastermind",
      "purpose": "Exklusive, teils spontane Live-Trainings (auch abends), um maximal Theorie in Praxis umzusetzen.",
      "outcome": "Du sammelst intensive Praxis-Eindrücke in Echtzeit und schärfst deine Umsetzung gemeinsam mit dem Team.",
      "howToStart": "Nur für Mastermind-Mitglieder - Termine/Spontan-Sessions im Ankündigungskanal verfolgen.",
      "prerequisites": "Mastermind-Zugang.",
      "keyTopics": [
        "Exklusive Live-Trainings",
        "Spontane Abend-Sessions",
        "Theorie in Praxis",
        "Eigener Aufzeichnungsbereich"
      ],
      "recommendedTutorials": [
        "Trade Tracer (Nachbereitung)",
        "Replay-Modus"
      ],
      "timingNote": "Spontane Termine, auch abends; live ideal, alle Sessions werden aufgezeichnet.",
      "prereqIds": [
        "mastermind-footprint-workshop"
      ],
      "unlocks": [
        "mastermind-excellence-1-1-kaan"
      ]
    },
    {
      "id": "mastermind-excellence-1-1-kaan",
      "label": "Excellence 1:1 (Kaan)",
      "track": "mastermind",
      "group": "Mastermind",
      "order": 7,
      "tier": "mastermind",
      "comingSoon": true,
      "purpose": "Persönliches 1:1-Mentoring direkt mit Kaan zur Ausbildung zum hauptberuflichen Trader.",
      "outcome": "Du bekommst individuelles, auf dich zugeschnittenes Mentoring mit personalisierten Aufgaben und persönlicher Performance-Kontrolle.",
      "howToStart": "Plätze sind stark begrenzt - bei Verfügbarkeit über die Mastermind anfragen; richtet sich an Trader mit hauptberuflichem Ziel.",
      "prerequisites": "Fortgeschrittener Stand und Mastermind-Zugang; Plätze begrenzt.",
      "keyTopics": [
        "1:1-Mentoring mit Kaan",
        "Personalisierte Aufgaben (Mindset/Orderflow/Analyse)",
        "Performance-Kontrolle",
        "Hauptberufliches Trading",
        "Feinschliff der Edge"
      ],
      "timingNote": "Noch nicht verfügbar (coming) - begrenzte Plätze, Qualität über Quantität; rein persönliche Termine, keine Aufzeichnung.",
      "prereqIds": [
        "mastermind-live-trading-mastermind"
      ]
    }
  ],
  "convergeFinale": true
};
