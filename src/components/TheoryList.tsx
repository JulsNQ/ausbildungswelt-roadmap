import { Video } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TheoryGroup } from "@/data/phases";

interface TheoryListProps {
  groups: TheoryGroup[];
}

/**
 * Rendert die Video-Gruppen einer Phase (Theorie-Block). Je TheoryGroup ein
 * Block mit fettem Gruppentitel (Video-Icon) und den Modulen als dezente Chips
 * darunter. Falls Lektionen/Dauer vorhanden, werden sie rechts klein angezeigt
 * (z.B. "67 Lektionen · 5h 46min"). Die Überschrift liefert die umgebende
 * Karte ("Das schaust du · Theorie") – hier bewusst keine zweite Überschrift.
 */
export default function TheoryList({ groups }: TheoryListProps) {
  if (groups.length === 0) return null;

  return (
    <section aria-label="Anzusehende Videos (Theorie)">
      <ul className="space-y-3">
        {groups.map((group, gi) => {
          const meta = formatMeta(group);
          return (
            <li
              key={`${group.group}-${gi}`}
              className="rounded-lg border border-border bg-card p-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2 text-sm font-semibold text-foreground">
                  <Video
                    className="size-3.5 shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                  <span className="truncate">{group.group}</span>
                </span>
                {meta && (
                  <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground">
                    {meta}
                  </span>
                )}
              </div>

              {group.modules.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-1.5 pl-6">
                  {group.modules.map((mod, mi) => (
                    <li
                      key={`${mod}-${mi}`}
                      className={cn(
                        "inline-flex items-center rounded-md border border-border",
                        "bg-background-secondary px-2 py-0.5 text-xs text-muted-foreground"
                      )}
                    >
                      {mod}
                    </li>
                  ))}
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
