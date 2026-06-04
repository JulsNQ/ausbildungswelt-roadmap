# Integration — Ausbildungswelt Wege-Roadmap

Diese App ist als eigenständiges Vite/React-Modul gebaut, aber so geschnitten,
dass sie 1:1 in die bestehende ABW-Plattform (`ausbildungswelt.traivend.com`)
als Route `/roadmap` eingehängt werden kann. Dieses Dokument beschreibt den
**Datenvertrag**, das **Mapping bestehender ABW-Module**, die **Fortschritts-
Übergabe** und die **LLM-Hooks**.

---

## 1. Datenvertrag (`src/types.ts`)

Alle Komponenten importieren ausschließlich aus `@/types`. Diese Typen sind die
Schnittstelle zum Host — ändere sie nur in Absprache.

### `Curriculum`

```ts
interface Curriculum {
  tracks: Track[];          // die Linien der Metro-Map (Welten)
  nodes: ModuleNode[];      // alle Stationen
  convergeFinale: boolean;  // true = 4 Welten laufen in die gemeinsame Finale-Phase
}
```

### `Track`

```ts
interface Track {
  id: TrackId;              // "fundament" | "scalping" | "intraday" | "dominik" | "bias" | "finale" | "mastermind"
  name: string;
  sub?: string;
  color: string;            // Hex, z. B. "#f6a823"
  kind: "shared" | "weg" | "overlay";
  order: number;
}
```

### `ModuleNode`

```ts
interface ModuleNode {
  id: string;               // eindeutige Station-ID (kebab-case, Track-Prefix)
  label: string;
  track: TrackId;
  order: number;            // Reihenfolge innerhalb des Tracks
  tier: "beide" | "mastermind";
  comingSoon?: boolean;     // true = rot/gestrichelt
  lessonCount?: number;
  durationLabel?: string;
  purpose?: string;         // "Wofür ist das Modul da?"
  outcome?: string;         // "Was kann ich danach?"
  howToStart?: string;      // "Wie fange ich an?"
  prerequisites?: string;   // Freitext-Voraussetzung
  prereqIds?: string[];     // IDs der Voraussetzungs-Module (Knowledge-Graph)
  unlocks?: string[];       // IDs der freigeschalteten Module
  keyTopics?: string[];
  recommendedTutorials?: string[];
  timingNote?: string;
  hasExam?: boolean;
}
```

### `UserProgress`

```ts
interface UserProgress {
  currentNodeId?: string;                 // aktuelle Station (orange Puls)
  completedNodeIds: string[];             // abgeschlossene Stationen
  tier: "beide" | "mastermind";
  chosenWeg?: TrackId;                    // gewählter Weg (eine "weg"-Linie)
  weltProgress?: Partial<Record<TrackId, { done: number; total: number }>>;
}
```

> Der `ProgressHeader` summiert **alle** `weltProgress`-Einträge zu einem
> Gesamt-Balken (`done/total`). `chosenWeg` liefert das Label „Aktueller Weg".
> Der Roadmap-Layout-Status (done/active/available/locked/coming) wird in
> `src/lib/layout.ts` aus `UserProgress` **abgeleitet** — der Host muss nur
> `completedNodeIds`, `currentNodeId` (+ optional `comingSoon` an der Node)
> liefern, nicht jeden Status einzeln setzen.

---

## 2. Bestehende ABW-Modul-IDs auf `ModuleNode.id` mappen

Die Roadmap nutzt eigene, stabile kebab-case-IDs (z. B.
`scalping-the-secret-orderflow`). Die ABW-Plattform hat eigene Modul-/Kurs-IDs
(z. B. numerische Course-IDs oder Slugs). Lege im Host eine **Adapter-Tabelle**
an, die beide Welten verbindet — so bleibt die Roadmap unabhängig von der
internen ABW-Datenbank.

```ts
// host/roadmapAdapter.ts
import type { UserProgress } from "@/types";

/** ABW-Course-ID/Slug  ->  ModuleNode.id der Roadmap. */
const ABW_TO_NODE: Record<string, string> = {
  "course-1001": "fundament-onboarding",
  "course-1002": "fundament-grundverstaendnis",
  "orderflow-secret": "scalping-the-secret-orderflow",
  // ... vollständige Tabelle pflegen
};

/** Umgekehrt: ModuleNode.id -> ABW-Course-ID (zum Verlinken/Deep-Link). */
const NODE_TO_ABW: Record<string, string> = Object.fromEntries(
  Object.entries(ABW_TO_NODE).map(([abw, node]) => [node, abw]),
);

export function nodeIdForAbw(abwId: string): string | undefined {
  return ABW_TO_NODE[abwId];
}

export function abwIdForNode(nodeId: string): string | undefined {
  return NODE_TO_ABW[nodeId];
}

/**
 * Baut UserProgress aus dem ABW-Backend.
 * `completedAbwIds` = abgeschlossene ABW-Module aus der ABW-DB.
 */
export function toUserProgress(input: {
  completedAbwIds: string[];
  currentAbwId?: string;
  tier: "beide" | "mastermind";
  chosenWeg?: UserProgress["chosenWeg"];
  weltProgress?: UserProgress["weltProgress"];
}): UserProgress {
  return {
    completedNodeIds: input.completedAbwIds
      .map(nodeIdForAbw)
      .filter((id): id is string => Boolean(id)),
    currentNodeId: input.currentAbwId ? nodeIdForAbw(input.currentAbwId) : undefined,
    tier: input.tier,
    chosenWeg: input.chosenWeg,
    weltProgress: input.weltProgress,
  };
}
```

**Klick auf eine Station → ABW-Kurs öffnen:** Im Host `onSelectNode` bzw. den
`ModuleDetail`-CTA so verdrahten, dass `abwIdForNode(nodeId)` den Deep-Link in
die echte Lernplattform liefert (z. B. `/ausbildung/<abwId>`).

---

## 3. Fortschritt vom Host übergeben

Im Demo-Modus liest `App.tsx` statisch `sampleProgress` aus
`src/data/progress.ts`. In der echten App kommt `progress` vom Host. Zwei
Varianten:

**A) Als Prop (empfohlen, wenn die Roadmap als Komponente eingebettet wird):**

```tsx
// host: /roadmap-Seite
import { curriculum } from "@/data/curriculum";
import { RoadmapApp } from "abw-wege-roadmap"; // App leicht zu RoadmapApp(props) erweitern

<RoadmapApp curriculum={curriculum} progress={toUserProgress(serverData)} />
```

Dafür `App.tsx` minimal anpassen: `progress`/`curriculum` als optionale Props
entgegennehmen und auf `sampleProgress`/`curriculum` zurückfallen.

**B) Per Fetch im Mount (wenn die Roadmap eine eigene Route bleibt):**

```tsx
const [progress, setProgress] = React.useState<UserProgress | null>(null);
React.useEffect(() => {
  fetch("/api/me/progress")
    .then((r) => r.json())
    .then((d) => setProgress(toUserProgress(d)));
}, []);
if (!progress) return <RoadmapSkeleton />;
```

Der `curriculum`-Datensatz selbst ist statisch (Inhaltsstruktur) und kann im
Bundle bleiben; nur `progress` ist nutzerspezifisch.

---

## 4. LLM-Hooks an ein Backend anbinden

Es gibt **zwei** klar isolierte Hooks. Beide sind bereits `async` signiert, der
Umbau auf `fetch` ist drop-in (Komponenten müssen nicht angefasst werden).

### a) Support-Chat — `askAssistant()` in `src/lib/assistant.ts`

Signatur (real):

```ts
export interface AssistantContext {
  curriculum: Curriculum;
  progress: UserProgress;
}

export async function askAssistant(
  question: string,
  ctx: AssistantContext,
): Promise<ChatMessage>; // ChatMessage.nodeRefs[] = Quick-Jump-Ziele
```

Aktuell: lokale Heuristik (Keyword-Matching). Für echtes LLM den Body ersetzen:

```ts
export async function askAssistant(
  question: string,
  ctx: AssistantContext,
): Promise<ChatMessage> {
  const res = await fetch("/api/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      currentNodeId: ctx.progress.currentNodeId,
      completedNodeIds: ctx.progress.completedNodeIds,
      chosenWeg: ctx.progress.chosenWeg,
    }),
  });
  const data = (await res.json()) as { content: string; nodeRefs?: string[] };
  return {
    id: `assistant-${Date.now()}`,
    role: "assistant",
    content: data.content,        // unterstützt **fett** und _kursiv_
    nodeRefs: data.nodeRefs,      // ModuleNode-IDs -> klickbare Quick-Jump-Chips
  };
}
```

> Backend-Empfehlung: serverseitig das `curriculum` als System-Kontext mitgeben
> (RAG über `purpose`/`outcome`/`keyTopics`), damit das Modell valide
> `nodeRefs` (existierende `ModuleNode.id`) zurückgibt. Travis MCP ist die
> Source-of-Truth für die Inhalte.

### b) Wissensdatenbank — `searchKnowledge()` in `src/components/KnowledgeBase.tsx`

Signatur (real):

```ts
export interface KnowledgeSearchResult {
  glossary: GlossaryEntry[];
  faqs: FaqEntry[];
}

export async function searchKnowledge(q: string): Promise<KnowledgeSearchResult>;
```

Aktuell filtert die KnowledgeBase lokal über `src/data/knowledge.ts`. Für eine
semantische KI-Suche den Stub ersetzen:

```ts
export async function searchKnowledge(q: string): Promise<KnowledgeSearchResult> {
  const res = await fetch(`/api/knowledge?q=${encodeURIComponent(q)}`);
  return (await res.json()) as KnowledgeSearchResult;
}
```

> Hinweis: Die `KnowledgeBase`-Komponente nutzt aktuell die lokalen Arrays
> direkt in einem `useMemo`. Für serverseitige Suche dort auf `searchKnowledge`
> + `useState`/`useEffect` (debounced) umstellen — die Datentypen
> (`GlossaryEntry`, `FaqEntry`) bleiben identisch.

---

## 5. Als Route `/roadmap` einhängen

Die App rendert headless ohne Router. Einbindung im Host-Router:

**React Router:**

```tsx
import RoadmapApp from "abw-wege-roadmap/src/App";

<Route path="/roadmap" element={<RoadmapApp />} />
```

**Next.js (App Router):**

```tsx
// app/roadmap/page.tsx
"use client";
import RoadmapApp from "@/abw-roadmap/App";
export default function Page() {
  return <RoadmapApp />;
}
```

Voraussetzungen im Host:

1. **Tailwind-Tokens** aus `src/index.css` + `tailwind.config.ts` übernehmen
   (HSL-Variablen `--background`, `--primary`, … und die `weg.*`-Track-Farben).
   Die Tokens sind 1:1 aus `ausbildungswelt.traivend.com` — falls der Host
   dieselben Tokens schon hat, entfällt das.
2. **Dark Mode**: `class="dark"` am `<html>` (siehe `index.html`).
3. **Font Inter** laden (im Demo via Google Fonts in `index.html`).
4. **Path-Alias `@/`** auf `src/` zeigen lassen (siehe `tsconfig.json` /
   `vite.config.ts`).
5. Dependencies: `framer-motion`, `d3` (+ `d3-selection`/`d3-zoom`),
   `lucide-react`, `clsx`, `tailwind-merge`.

Der Header reagiert auf das `"abw:continue"`-CustomEvent (Button „Fortsetzen").
Im Host kann dieses Event genutzt werden, um direkt in den ABW-Kurs der
aktuellen Station zu deep-linken statt nur die Station zu selektieren.
