// Echte Modul-/Video-URLs der Ausbildungswelt (ausbildungswelt.traivend.com).
// Quelle: /api/modules/all — Modul-IDs 1:1 abgegriffen (2026-06-14/15).
// Modul-URL = `${BASE}/modules/{id}`. Key = EXAKTER Titel wie in phases.ts
// `theory[].modules` (für moduleVideoUrls) bzw. phase-extras.ts `extraVideos` (für
// extraVideoUrls). Ist ein Eintrag vorhanden, wird der Titel klickbar (neuer Tab);
// sonst öffnet er die In-App-Modul-Ansicht (über findNodeIdForModule).
//
// NEUE vs. ALTE Ausbildungswelt (Stand 2026-06-15, Juls' Regel — datengetrieben):
// Maßgeblich ist die ROLLEN-Freigabe je Modul (aus /api/modules/all):
// • Modul hat eine DIREKT zugewiesene Schüler-Rolle (BIAS_MASTERY/ORDERFLOW_MASTERY)
//   → ein Schüler kann es öffnen → NEUE Welt (mod < 1000).
// • Modul hat NUR geerbte Rollen (directRoles leer) → Plattform sperrt auf TEAM
//   (hasRoleAccess=false, missingRoles:["TEAM"]) → gesperrt → ALTE Welt (#1000–1053).
// Analyse: debug/role_final.mjs · Alt-Baum: design-variants/app/legacy_tree.json.

const BASE = "https://ausbildungswelt.traivend.com";
const mod = (id: number) => `${BASE}/modules/${id}`;

/** Theorie-Modul-Titel → echte Modul-Seite auf der Plattform. */
export const moduleVideoUrls: Record<string, string> = {
  // ════ NEUE Welt — Schüler-Zugriff vorhanden (direkte Rolle, hasRoleAccess=true) ════
  "Onboarding": mod(1),                              // BIAS_MASTERY
  "Charttechnisches Grundverständnis": mod(3),      // BIAS_MASTERY
  "Fundamentales Grundverständnis": mod(2),         // BIAS_MASTERY
  "Grundlagen-Analyse": mod(10),                    // BIAS_MASTERY
  "Bias": mod(11),                                  // BIAS_MASTERY
  "Spielfeldanalyse": mod(12),                      // OFM+TEAM+BIAS (direkt)
  "Technische Grundlagen": mod(67),                 // BIAS_MASTERY ("Technik")
  "Edge-Schmiede": mod(140),                        // OFM direkt freigegeben
  "Overtrading Webinar": mod(147),                  // OFM direkt freigegeben
  "Die Skalierung": mod(151),                       // OFM direkt freigegeben
  // FLAG: zugänglich (OFM direkt), aber NEU noch LEER (0 Lektionen):
  "Live-Markt-Analyse": mod(139),
  "Wake-Up-Calls": mod(146),

  // ════ ALTE Welt — neu nur per TEAM erreichbar (directRoles leer → gesperrt) ════
  // P5 Management → #1014 (Scalping-Mgmt) / #1031 (Intraday-Mgmt)
  "Trademanagement": mod(1014),
  "Risikomanagement": mod(1014),
  "Intraday Management": mod(1031),
  "Scalping Management": mod(1014),
  // P6 Orderflow → #1015 "THE SECRET – Der Orderflow" (bündelt alle 12)
  "FPC-Grundlagen": mod(1015),
  "Grundlagen vom Orderflow": mod(1015),
  "Algos": mod(1015),
  "Auktionsqualität und -geschwindigkeit": mod(1015),
  "FPC (fortgeschritten)": mod(1015),
  "Delta/Cum-Delta": mod(1015),
  "Price Action": mod(1015),
  "Liquidität (Spoofing/Flipping)": mod(1015),
  "Korrelation": mod(1015),
  "Anomalien": mod(1015),
  "Indikatoren": mod(1015),
  "Erweiterte Marktmechanismen (fortgeschritten)": mod(1015),
  // P6 Fortgeschrittenes Fundament → #1016 / #1012 / #1053
  "Marktcharakteristiken und Logiken": mod(1016),
  "Die entscheidenden Kernfaktoren": mod(1012),
  "Was ist ein Trading-Setup?": mod(1016),
  "Orderflow Workshop": mod(1053),
  // P7a/b Handelsansätze → #1018 (Scalping) / #1029 (Intraday)
  "Scalping (Strategien & Setups)": mod(1018),
  "Intraday (Strategien)": mod(1029),
  // FLAG: "TradeTracer" gesperrt, aber KEIN Alt-Pendant (Journaling, neu leer) →
  // bleibt vorerst auf neuer Seite; ggf. entlinken (In-App-Fallback).
  "TradeTracer – Video-Lektion": mod(89),
  // P9 Tradingpsychologie (Kaan/Alex gesperrt) → #1021 / #1033 (Mindset)
  "Die Tradingpsychologie (Kaan)": mod(1021),
  "Die Tradingpsychologie (Alex)": mod(1033),
  // P10a Eigenkapital → #1022 "Die Umsetzung ins Echtgeld"
  "Eigenkapital": mod(1022),
  // FLAG: "Fremdkapital" gesperrt, aber KEIN Alt-Pendant. Neu (#150) hat 13 echte
  // Lektionen → erstmal auf neu gelassen; falls FK in der alten Welt steckt, ID nennen.
  "Fremdkapital": mod(150),
  // P12 Researchwelt → #1044–1052 (1:1, exakte Lektionszahlen)
  "Einführung Research": mod(1044),
  "Research Orderflow": mod(1045),
  "Research im FPC": mod(1046),
  "Research der Struktur": mod(1047),
  "Research der Handelsansätze": mod(1048),
  "Research des Managements": mod(1049),
  "Research der Bias": mod(1050),
  "Zusatzmodul – Erweiterte Inhalte": mod(1051),
  "Abschluss – Meine Worte an dich": mod(1052),
};

/**
 * Titel eines "Zusätzlichen Videos" → echte Lesson-URL.
 * Wird per debug/lessons-Crawl befüllt (Format `${BASE}/lessons/{id}/{slug}`).
 * Noch leer → die zusätzlichen Videos öffnen die In-App-Modul-Ansicht als Fallback.
 */
export const extraVideoUrls: Record<string, string> = {
  // Offizielle Links aus Juls' Leitfaden-Google-Doc (HTML-Export 2026-06-15),
  // positionsgenau zugeordnet + per URL-Slug gegen den Titel verifiziert.
  // ALLE 55 Zusatzvideos verlinkt. Pfade: /wissen/tutorials/… · /wissen/aufzeichnungen/… · /lessons/…
  "Makrochart von Alex": "https://ausbildungswelt.traivend.com/wissen/tutorials/makrokonomie/makrochart-von-alex",
  "Allgemeinwissen an der Börse mit Thomas Renner": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/special-events/allgemeinwissen-an-der-bo-rse-mit-thomas-renner-1777828179302",
  "MAKROÖKONOMIE WORKSHOP – TEIL 1": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/workshops/makrookonomie-workshop-teil-1",
  "MAKROÖKONOMIE WORKSHOP – TEIL 2": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/workshops/makrookonomie-workshop-teil-2",
  "Die Grundlogik des Marktes – Das Fundament jeder Analyse": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/002-die-grundlogik-des-marktes-das-fundament-jeder-analyse",
  "FAQ vom 13.05.2026 (Locations und Handelsbewertungen)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-vom-13-05-2026-locations-und-handelsbewertungen-1778694414924",
  "FAQ Aufzeichnung 09. September (Thema Konsolidierungen)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-09-september-thema-konsolidierungen",
  "FAQ Aufzeichnung 13. Mai 2025 (Thema: Marktcharakteristiken Research)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-13-mai-2025-thema-marktcharakteristiken-research",
  "FAQ Aufzeichnung 20. Mai 2025 (Thema: Marktcharakteristiken Research Part 2)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-20-mai-2025-thema-marktcharakteristiken-research-part-2",
  "Rithmic Trader Pro – Daily Loss Limit einstellen": "https://ausbildungswelt.traivend.com/wissen/tutorials/technisch/rithmic-trader-pro-daily-loss-limit-einstellen",
  "Rithmic Trader Pro – Positionen schließen": "https://ausbildungswelt.traivend.com/wissen/tutorials/technisch/rithmic-trader-pro-positionen-schliessen",
  "Datenfeed verbinden": "https://ausbildungswelt.traivend.com/wissen/tutorials/technisch/datenfeed-verbinden",
  "Hardware Workshop mit Darwin": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/special-events/hardware-workshop-mit-darwin",
  "Aktives Management meistern – Part 1": "https://ausbildungswelt.traivend.com/wissen/tutorials/management/aktives-management-meistern-part-1",
  "Aktives Management meistern – Part 2": "https://ausbildungswelt.traivend.com/wissen/tutorials/management/aktives-management-meistern-part-2",
  "Performance boosten – Risikomanagement, SL Setzung – Part 4": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/performance-boosten-risikomanagement-sl-setzung-part-4",
  "Management Tipps": "https://ausbildungswelt.traivend.com/wissen/tutorials/management/management-tipps",
  "RISIKOMANAGEMENT Webinar": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/special-events/risikomanagement-webinar",
  "FAQ Aufzeichnung vom 03.02.2026 (Erwartungshaltung, Management)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/special-events/faq-aufzeichnung-vom-03-02-2026-erwartungshaltung-management",
  "Tradeklassifizierungen – filtere um endlich voranzukommen!": "https://ausbildungswelt.traivend.com/wissen/tutorials/handelsanstze/tradeklassifizierungen-filtere-um-endlich-voranzukommen",
  "FAQ Aufzeichnung vom 09. Dezember (4 Kernfaktoren meines Handels)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/special-events/faq-aufzeichnung-vom-09-dezember-4-kernfaktoren-meines-handels",
  "FAQ Aufzeichnung vom 05. Mai 2026 (Akkumulationen, Distributionen & Exhaustions, Starke Hochs und Tiefs, ATR & Research)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-vom-05-mai-2026-akkumulationen-distributionen-exhautions-starke-hochs-und-tiefs-atr-research-1778000998635",
  "FAQ vom 14. April 2026 (Range, Trend und Orderflowphasen)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-vom-14-april-2026-range-trend-und-orderflowphasen-1776252563462",
  "Bookmap – Wie erkenne ich Stopruns?": "https://ausbildungswelt.traivend.com/wissen/tutorials/bookmap/bookmap-wie-erkenne-ich-stopruns",
  "Fakes in Bookmap besser antizipieren": "https://ausbildungswelt.traivend.com/wissen/tutorials/bookmap/fakes-in-bookmap-besser-antizipieren",
  "Liquidität – so interpretierst du Magnetpunkte und Blockaden": "https://ausbildungswelt.traivend.com/wissen/tutorials/bookmap/liquiditaet-so-interpretierst-du-magnetpunkte-und-blockaden",
  "Starke/schwache Hochs und Tiefs für die Struktur nutzen": "https://ausbildungswelt.traivend.com/wissen/tutorials/bookmap/starke-schwache-hochs-und-tiefs-fuer-die-struktur-nutzen",
  "FAQ Aufzeichnung 15. April 2025 (Thema: Bookmap Research)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-15-april-2025-thema-bookmap-research",
  "FAQ Aufzeichnung 14. Januar 2025 (Thema: Liquiditäten in Bookmap, Tipps fürs Management, Locationfindung und Interpretation)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-14-januar-2025",
  "Part 3 – Marktverständnis Beispiele vom Smart Money Concept": "https://ausbildungswelt.traivend.com/wissen/tutorials/orderflow/part-3-marktverstaendnis-beispiele-vom-smart-money-concept",
  "Part 5 – Marktverständnis Beispiele Order Blocks": "https://ausbildungswelt.traivend.com/wissen/tutorials/orderflow/part-5-marktverstaendnis-beispiele-order-blocks",
  "Part 6 – Marktverständnis Beispiele Fair Value Gaps": "https://ausbildungswelt.traivend.com/wissen/tutorials/orderflow/part-6-marktverstaendnis-beispiele-fair-value-gaps",
  "Praxisbeispiele Teil 1": "https://ausbildungswelt.traivend.com/wissen/tutorials/intraday/praxisbeispiele-teil-1",
  "Praxisbeispiele Teil 2": "https://ausbildungswelt.traivend.com/wissen/tutorials/intraday/praxisbeispiele-teil-2",
  "Praxisbeispiele Teil 3": "https://ausbildungswelt.traivend.com/wissen/tutorials/intraday/praxisbeispiele-teil-3",
  "Livetrading vom 19.05.2026 (Kaan)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/livetrading/livetrading-vom-19-05-2026-1779294564301",
  "Livetrading vom 22. April 2026 (Alex)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/livetrading/livetrading-vom-22-april-2026",
  "Livetrading vom 05. März 2026 (Kian)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/livetrading/livetrading-vom-05-maerz-2026",
  "Edge Findung – Coaches in der Ausbildungswelt": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/edge-findung-coaches-in-der-ausbildungswelt",
  "Trading EDGE – so findest du deine!": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/trading-edge-so-findest-du-deine",
  "Das Profitabilitätsdreieck": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/das-profitabilitaetsdreieck",
  "Performance boosten – Der Tradingplan – Part 5": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/performance-boosten-der-tradingplan-part-5",
  "Tradingjournal – Die Nachbereitung": "https://ausbildungswelt.traivend.com/wissen/tutorials/technisch/tradingjournal-die-nachbereitung",
  "Mindset – Der Weg des Traders": "https://ausbildungswelt.traivend.com/wissen/tutorials/mindset/mindset-der-weg-des-traders",
  "Mindset – DEINE AUFGABE – JETZT!!!": "https://ausbildungswelt.traivend.com/wissen/tutorials/mindset/mindset-deine-aufgabe-jetzt",
  "Psychologie Webinar mit Stanislav Schweizer": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/special-events/psychologie-webinar-mit-stanislav-schweizer",
  "FAQ Aufzeichnung vom 10. Juli 2024 (Thema: Mindset Call)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-10-juli-2024",
  "Fremdkapital Crashkurs": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/fremdkapital-crashkurs",
  "Wie baut man am besten sein FK Konto auf?": "https://ausbildungswelt.traivend.com/wissen/tutorials/allgmein/wie-baut-man-am-besten-sein-fk-konto-auf",
  "Möglichkeiten zum Nachskalieren beim Trade vom 13.02.2025 (Kian)": "https://ausbildungswelt.traivend.com/wissen/tutorials/management/moeglichkeiten-zum-nachskalieren-beim-trade-vom-13-02-2025-kian",
  "Research im Bookmap Replaymodus": "https://ausbildungswelt.traivend.com/wissen/tutorials/bookmap/research-im-bookmap-replaymodus",
  "FAQ Aufzeichnung vom 02. Juni 2026 (Bias Einstiege Research+Bookmap)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-vom-02-juni-2026-bias-einstiege-research-bookmap-1780420505926",
  "FAQ Aufzeichnung vom 19. Mai 2026 (Bias Einstiege Research)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-vom-19-mai-2026-bias-einstiege-research-1779210293513",
  "FAQ Aufzeichnung 02. April 2026 (Handelsverlaufresearch & Konsolidierungen)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-02-april-2026-handelsverlaufresearch-konsolidierungen-1775153603792",
  "FAQ Aufzeichnung vom 18. November 2025 (Bias Research)": "https://ausbildungswelt.traivend.com/wissen/aufzeichnungen/faq-mastermind/faq-aufzeichnung-vom-18-november-2025-bias-research-mkv",
};

/** Optional: eine Basis-/Kurs-URL als Fallback für ALLE Module/Videos. */
export const platformBaseUrl: string | undefined = undefined;

function pick(map: Record<string, string>, key: string): string | undefined {
  const u = map[key];
  if (u && u.length > 0) return u;
  return platformBaseUrl && platformBaseUrl.length > 0 ? platformBaseUrl : undefined;
}

/** URL für ein Theorie-Modul (oder undefined → kein Link). */
export function moduleUrl(moduleLabel: string): string | undefined {
  return pick(moduleVideoUrls, moduleLabel);
}

/** URL für ein "Zusätzliches Video" (oder undefined → kein Link). */
export function extraVideoUrl(title: string): string | undefined {
  return pick(extraVideoUrls, title);
}
