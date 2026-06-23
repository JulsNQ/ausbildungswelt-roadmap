"use client";

import { Video, Check, Play, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { moduleUrl } from "@/data/video-links";
import { findNodeIdForModule } from "@/lib/module-links";
import type { TheoryGroup } from "@/data/phases";

interface TheoryListProps {
  groups: TheoryGroup[];
  /** Bestandene Curriculum-Node-IDs → grünes Häkchen am Modul. */
  passed?: Set<string>;
  /** Klick auf ein Modul → öffnet die Modul-Ansicht (sofern kein externer Video-Link). */
  onOpenModule?: (nodeId: string) => void;
  /** Phase gesperrt → Module als Vorschau (ausgegraut, nicht klickbar). */
  locked?: boolean;
}

/**
 * Rendert die Video-Gruppen einer Phase. Je Gruppe ein Block mit Titel (+ Lektionen/
 * Dauer) und den Modulen als Chips. Ein Modul-Chip ist klickbar und führt direkt zum
 * Modul: zum echten Video, sobald in `video-links.ts` eine URL hinterlegt ist, sonst
 * zur In-App-Modul-Ansicht. Bestandene Module (aus den realen Abschlussprüfungen)
 * bekommen ein grünes Häkchen.
 */
export default function TheoryList({ groups, passed, onOpenModule, locked }: TheoryListProps) {
  if (groups.length === 0) return null;

  return (
    <section aria-label="Videos der Phase">
      <ul className="space-y-3">
        {groups.map((group, gi) => {
          const meta = formatMeta(group);
          return (
            <li
              key={`${group.group}-${gi}`}
              className="rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2.5 font-display text-sm font-bold tracking-tight text-foreground">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/12 text-primary">
                    <Video className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="truncate">{group.group}</span>
                </span>
                {meta && (
                  <span className="eyebrow nums shrink-0 whitespace-nowrap text-muted-foreground">
                    {meta}
                  </span>
                )}
              </div>

              {group.modules.length > 0 && (
                <ul className="mt-2.5 flex flex-wrap gap-1.5 pl-[2.125rem]">
                  {group.modules.map((mod, mi) => {
                    if (locked) {
                      return (
                        <li key={`${mod}-${mi}`} className="inline-flex items-center gap-1.5 rounded-md border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] px-2.5 py-1 text-xs text-muted-foreground/70">
                          <Lock className="h-3 w-3 shrink-0 opacity-70" aria-hidden />{mod}
                        </li>
                      );
                    }
                    const nodeId = findNodeIdForModule(mod, group.group);
                    const done = Boolean(nodeId && passed?.has(nodeId));
                    const url = moduleUrl(mod);
                    const canOpen = Boolean(url) || Boolean(nodeId && onOpenModule);

                    const cls = cn(
                      "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition",
                      done
                        ? "border-success/40 bg-success/10 text-foreground"
                        : "border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] text-muted-foreground",
                      canOpen && "cursor-pointer hover:border-primary/50 hover:text-foreground",
                    );

                    const inner = (
                      <>
                        {done ? (
                          <Check className="h-3 w-3 shrink-0 text-success" aria-hidden />
                        ) : canOpen ? (
                          <Play className="h-3 w-3 shrink-0 text-primary" aria-hidden />
                        ) : null}
                        {mod}
                      </>
                    );

                    if (url) {
                      return (
                        <li key={`${mod}-${mi}`} className="contents">
                          <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                        </li>
                      );
                    }
                    if (nodeId && onOpenModule) {
                      return (
                        <li key={`${mod}-${mi}`} className="contents">
                          <button type="button" onClick={() => onOpenModule(nodeId)} aria-label={`Modul öffnen: ${mod}`} className={cls}>{inner}</button>
                        </li>
                      );
                    }
                    return (
                      <li key={`${mod}-${mi}`} className={cls}>{inner}</li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Baut die rechte Meta-Zeile, z.B. "67 Lektionen · 5h 46min". */
function formatMeta(group: TheoryGroup): string | null {
  const parts: string[] = [];
  if (typeof group.lessonCount === "number") {
    parts.push(`${group.lessonCount} Lektionen`);
  }
  if (group.durationLabel) {
    parts.push(group.durationLabel);
  }
  return parts.length > 0 ? parts.join(" · ") : null;
}
