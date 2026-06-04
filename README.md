# Ausbildungswelt — Wege-Roadmap

Interaktive **Metro-Map** der Traivend Ausbildungswelt 2.0. Zeigt alle Lernpfade
(Welten) als verzweigte Linien-Roadmap: gemeinsames Fundament → vier Wege
(Scalping, Intraday, Dominiks Edge, BIAS Mastery) → gemeinsame Finale-Phase,
mit paralleler Mastermind-Overlay-Linie.

Features:

- **Wege-Roadmap** (`WegeRoadmap`): SVG-Metro-Map mit d3-Zoom/Pan, animierten
  Linien, Hover-Dimming, Status-Optik (done/active/available/coming/locked).
- **Modul-Detail** (`ModuleDetail`): Sheet rechts mit Zweck, Outcome, Einstieg,
  Kernthemen, Tutorials, Timing und Mini-Knowledge-Graph (Voraussetzungen ↔
  schaltet frei) mit Quick-Jump.
- **Roadmap-Lotse** (`SupportChat`): Kontext-Chat mit Schnellfragen; Antworten
  verlinken Stationen als klickbare Chips.
- **Wissensdatenbank** (`KnowledgeBase`): durchsuchbares FAQ + Glossar.
- **Fortschritts-Header** (`ProgressHeader`): sticky Top-Bar mit Gesamt-Balken,
  aktuellem Weg, „Fortsetzen" und Icon-Buttons für Chat/Wissensdatenbank.

Dark-Theme, Inter, shadcn-Ästhetik. Alle UI-Texte auf Deutsch.

---

## Schnellstart

```bash
npm install
npm run dev        # Vite Dev-Server (http://localhost:5173)
npm run build      # tsc -b && vite build  ->  dist/
npm run preview    # gebautes Bundle lokal servieren
npm run typecheck  # tsc -b --noEmit
```

Voraussetzung: Node 18+.

---

## Ordnerstruktur

```
ausbildungswelt-roadmap/
├─ index.html              # Dark-Mode + Inter, Mount-Point #root
├─ tailwind.config.ts      # Design-Tokens (HSL-Variablen + weg.*-Track-Farben)
├─ vite.config.ts          # @/-Alias auf src/
├─ src/
│  ├─ main.tsx             # ReactDOM-Mount
│  ├─ App.tsx              # Komposition aller Komponenten + State (Demo)
│  ├─ index.css            # Tailwind + Design-Tokens (:root)
│  ├─ types.ts             # Datenvertrag (Curriculum/ModuleNode/UserProgress/…)
│  ├─ components/
│  │  ├─ ProgressHeader.tsx   # sticky Header
│  │  ├─ WegeRoadmap.tsx      # SVG-Metro-Map (d3-zoom)
│  │  ├─ ModuleDetail.tsx     # Detail-Sheet + Knowledge-Graph
│  │  ├─ SupportChat.tsx      # Roadmap-Lotse (Chat)
│  │  ├─ KnowledgeBase.tsx    # FAQ + Glossar (Dialog)
│  │  └─ ui/                  # shadcn-artige Primitives (Button, Sheet, Dialog, …)
│  ├─ lib/
│  │  ├─ layout.ts         # computeLayout(): Curriculum+Progress -> Positionen/Status
│  │  ├─ assistant.ts      # askAssistant() — Chat-Engine (LLM-Hook)
│  │  └─ utils.ts          # cn()
│  └─ data/
│     ├─ curriculum.ts     # echte Inhaltsstruktur (aus Travis MCP zusammengefasst)
│     ├─ knowledge.ts      # FAQ + Glossar
│     └─ progress.ts       # sampleProgress (Demo-Nutzerstand)
├─ INTEGRATION.md          # Datenvertrag, ABW-ID-Mapping, LLM-Hooks, /roadmap-Route
└─ README.md
```

---

## Mock vs. echt

**Echt (Source-of-Truth-nah, aus Travis MCP zusammengefasst):**

- `src/data/curriculum.ts` — Tracks + Module mit Zweck/Outcome/Kernthemen/Timing.
  Inhaltlich aus den ABW-Quelltexten verdichtet, nichts frei erfunden.
- `src/data/knowledge.ts` — FAQ + Glossar der Ausbildung.
- `src/types.ts` — stabiler Datenvertrag zum Host.
- Komponenten + Layout-Engine (`lib/layout.ts`) sind produktionsreif.

**Mock / Stub (für die echte App ersetzen — siehe `INTEGRATION.md`):**

- `src/data/progress.ts` (`sampleProgress`) — Demo-Fortschritt. In Produktion
  kommt `UserProgress` vom Host (Prop oder `/api/me/progress`).
- `askAssistant()` in `src/lib/assistant.ts` — aktuell lokale Keyword-Heuristik;
  Hook für echtes LLM (`/api/assistant`).
- `searchKnowledge()` in `src/components/KnowledgeBase.tsx` — aktuell lokale
  Substring-Suche; Hook für semantische KI-Suche (`/api/knowledge`).
- „Fortsetzen" feuert ein `abw:continue`-CustomEvent; im Host an Deep-Link in
  den echten Kurs binden.

Details zur Anbindung: **`INTEGRATION.md`**.
