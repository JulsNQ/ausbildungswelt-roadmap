# Ausbildungswelt — Design- & Tech-Referenz

Rekonstruiert aus den HTML/CSS/JS-Downloads von `ausbildungswelt.traivend.com`
(`Downloads/downloadpage/204138`), Snapshot 2026-05-30.

## Tech-Stack (für 1:1-Match des Deliverables)
- **React + Vite** SPA (`index-*.js`, `index-*.css`), Capacitor-fähig (native/iOS Wrapper)
- **Tailwind CSS** + **shadcn/ui** (HSL-CSS-Variablen-Tokens, `--radius` etc.)
- **D3.js** gebündelt (`vendor-d3`) → Baum/Graph-Visualisierung möglich
- **Leaflet** gebündelt (`vendor-leaflet`) → Karten-/Pan-Zoom-Visualisierung möglich
- Video-CDN: **Bunny** (`admin/bunny-*`)
- Fonts: **Inter** (primär), **Dancing Script** (dekorativ), ui-monospace

## Design-Tokens (Dark = Default)
HSL-Tripel wie in shadcn (`hsl(var(--x))`).

| Token | HSL | ~Hex | Rolle |
|---|---|---|---|
| `--background` | `0 0% 7%` | #121212 | App-BG |
| `--background-secondary` | `0 0% 12%` | #1f1f1f | Sektion-BG |
| `--foreground` | `0 0% 98%` | #fafafa | Text |
| `--primary` | `38 92% 55%` | ~#f6a823 | **Orange** (Akzent/CTA/aktive Linie) |
| `--primary-glow` | `33 100% 64%` | ~#ffb24d | Glow/Hover |
| `--primary-foreground` | `0 0% 7%` | #121212 | Text auf Orange |
| `--card` | `0 0% 10%` | #1a1a1a | Karten |
| `--card-elevated` | `0 0% 14%` | #242424 | erhabene Karten |
| `--secondary` | `0 0% 18%` | #2e2e2e | sekundär |
| `--muted` | `0 0% 20%` | #333 | gedämpft |
| `--muted-foreground` | `0 0% 65%` | #a6a6a6 | Sekundärtext |
| `--accent` | `38 92% 55%` | ~#f6a823 | = primary |
| `--border` | `0 0% 20%` | #333 | Rahmen |
| `--input` | `0 0% 18%` | #2e2e2e | Inputs |
| `--ring` | `38 92% 55%` | orange | Focus-Ring |
| `--success` | `142 76% 36%` | ~#16a34a | grün (abgeschlossen) |
| `--success-glow` | `142 76% 50%` | | |
| `--destructive` | `0 84% 60%` | rot | Fehler |
| `--radius` | `.75rem` | 12px | Eck-Radius |

Light-Mode existiert ebenfalls (Border `32 18% 80%` etc.), Default ist Dark.

## Vorhandene Routes (Auszug)
- Public/Member: `/`, `/ausbildung`, `/modules`, `/modules/:id`, `/achievements`
- Riesiger Admin: `/admin/modules`, `/admin/exam-definitions/*` (Prüfungen, Swipe-Series, Fragen),
  `/admin/levels`, `/admin/lexicon` (Glossar), `/admin/events`, `/admin/mentors`,
  `/admin/bootcamps`, `/admin/downloads`, `/admin/blog`, `/admin/content`, `/admin/bunny-*`,
  `/admin/calendly-subscriptions`, `/admin/call-credits`, `/admin/conversion-stats`, `/admin/audit-logs`
- → Timing/Reihenfolge wird über Admin gepflegt („wird von jemandem kontrolliert")

## Vorhandene Entitäten / Sektionen (aus UI-Strings)
Dashboard · Ausbildung · **Module** (+„Module tree for mission selection") · Lektionen ·
**Prüfung/Prüfungen** (mit Versuchen, bestanden/nicht bestanden) · **Fortschritt** (rücksetzbar) ·
**Module abgeschlossen** · Tutorials · Aufzeichnungen · **Live Trading** · **Mastermind** ·
**Mastermind Exercises** · **Orderflow Mastery** / **Orderflow Workshop** · Achievements · Levels · Lexicon (Glossar)

## Konsequenz fürs Deliverable
- Kein Repo-Zugriff → **eigenständige, design-gematchte React+Tailwind+shadcn-Komponente** liefern,
  die der Dev gegen die bestehende Module-/Fortschritts-/Prüfungs-/Tier-API verdrahtet.
- **Datenvertrag** definieren: Welche Felder erwartet die Roadmap je Modul
  (id, titel, phase, tier, status[locked/active/done], lessonCount, examState, prerequisites, timing).
- Bestehendes Glossar (`lexicon`) = Datenquelle für die KI-Wissensdatenbank/FAQ.
- D3 für Metro-Linienführung, optional Leaflet für Pan/Zoom der großen Karte.
