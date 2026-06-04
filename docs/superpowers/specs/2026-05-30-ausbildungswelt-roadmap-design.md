# Ausbildungswelt Roadmap — Design-Spec

**Datum:** 2026-05-30 · **Projekt:** Visuelle Wege-Roadmap für `ausbildungswelt.traivend.com`

## Ziel
Eine eigene Sektion in der Traivend-Ausbildungswelt, die Nutzer **Schritt für Schritt** durch die Lerninhalte führt — als **animierte, verzweigte „Wege"-Roadmap** (Metro-/Netz-Optik). Auch absolute Anfänger sollen jederzeit verstehen: *wo bin ich, was habe ich, was kommt als Nächstes, welchen Weg gehe ich.*

## Grundlagen (verifiziert)
- **Stack der ABW:** React + Vite + Tailwind + shadcn/ui, **D3 + Leaflet** bereits gebündelt, Bunny-Video-CDN, Fonts Inter.
- **Design-Tokens** (Dark default): siehe `docs/ausbildungswelt-design-reference.md`. Primary Orange `hsl(38 92% 55%)`, BG `0 0% 7%`, Radius `.75rem`.
- **Echte Struktur** (aus 14 Screenshots, `data/abw-structure.json`) + **Inhalte/Metadaten** (aus Travis, `data/areas.json` + `data/synth.json`).
- **Kein Repo-Zugriff** → Deliverable ist eine **eigenständige, design-gematchte React-Komponente** + Preview-Harness + Integrations-Doc (Datenvertrag). Der Dev verdrahtet sie gegen die bestehende Module-/Fortschritts-/Prüfungs-/Tier-API.

## Topologie: „Wege-Netz" (Diamant)
- **Fundament (Pflicht für alle):** Onboarding · Grundverständnis · Grundlagen-Analyse · Spielfeldanalyse · Technik.
- **Hub „Wähle deinen Weg"** → 4 eigenständige Welten (frei navigierbar):
  1. 🟠 **Scalping-Welt** (Traivend Scalping, 498 L)
  2. 🔵 **Intradaywelt** (274 L)
  3. 🟢 **Intraday – Dominik's Edge** (89 L, SMC/ICT)
  4. 🟣 **BIAS Mastery** (509 L)
- **Finale (gemeinsam):** Research-Welt → Echtgeld → Skalierung → Abschluss.
- **Mastermind-Schiene (parallel, tier-gated):** Sonntags-Webinare · wöchentl. Live-Tradings · FAQ-Calls · Special Events · Footprint-Workshop · Excellence 1:1.
- **Config-Flag** `convergeFinale` (default true) — auf false werden die 4 Welten komplett unabhängig (eigener Abschluss je Welt).

## Status-Modell je Station
`done` (grün) · `active` (orange Puls = aktuelle Station) · `available` (offen, Welt-Farbe) · `locked` (Voraussetzung fehlt) · `coming` (🔴 noch nicht produziert, „Erforderlich: Team"). Tier: `beide | mastermind`.

## Features (alles aus der Audio außer Exercises)
1. **Animierte Roadmap** (`WegeRoadmap`) — D3-Layout + Framer-Motion. Pan/Zoom, Linien-Animation entlang des Fortschritts, Hover-Highlight, Klick → Modul-Detail. Zeigt jederzeit „du bist hier".
2. **Modul-Infokarte / Knowledge-Panel** (`ModuleDetail`) — pro Modul: *Wofür ist das Modul da · Was kann ich danach · Wie fange ich an (Voraussetzungen) · Kernthemen · empfohlene Tutorials · Timing (wann anschauen, live vs. Aufzeichnung)*. Datenbasis = Travis-Metadaten.
3. **Knowledge-Graph (Mini)** je Modul — kleine Beziehungsansicht: Voraussetzungen ← Modul → schaltet frei; zeigt zugehörige Tutorials/Prüfung.
4. **Support-Chat** (`SupportChat`) — Assistent in der Roadmap: „Wo soll ich anfangen / Was als Nächstes / Erklär mir Modul X". MVP: Antwort-Engine über die Curriculum-Daten; Schnittstelle für echtes LLM vorbereitet.
5. **KI-Wissensdatenbank / FAQ** (`KnowledgeBase`) — durchsuchbare Antworten auf häufige Fragen, gespeist aus Glossar (`lexicon`) + FAQ. MVP: lokale Suche; LLM-Hook vorbereitet.
6. **Fortschritts-Header** — Gesamtfortschritt, aktuelle Welt, „Fortsetzen".

## Datenvertrag (Integration)
`src/types.ts` definiert `Curriculum`, `Track`, `ModuleNode`, `UserProgress`. Die Komponente erhält `curriculum` (statisch) + `progress` (vom Host) als Props. `src/data/curriculum.ts` = aus ABW-Struktur + Travis gemergte Default-Daten (zugleich Mock für den Preview-Harness). Adapter-Doc in `INTEGRATION.md`: Mapping bestehender Module-IDs → Roadmap-Nodes.

## Liefer-Artefakte
- Lauffähiger Vite-Preview (`npm run dev`) mit Mock-Daten.
- React/TS-Komponenten (drop-in), Tailwind-Tokens = ABW.
- `INTEGRATION.md` (Datenvertrag, Wiring, LLM-Hooks).

## Out of Scope
- Exercises-System (bewusst weggelassen).
- Echte Backend-/LLM-Verdrahtung (Hooks vorbereitet, Verkabelung macht der Dev).

## Offene Mini-Punkte (vom Team zu bestätigen)
Webinar-Wochentage/Uhrzeiten, exakte Lektionszahlen, finale Reihenfolge BIAS-Charakteristiken — siehe `data/synth.json` `open_questions`. Nicht blockierend.
