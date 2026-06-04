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
              className="rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-3.5 transition hover:-translate-y-0.5"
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
                  {group.modules.map((mod, mi) => (
                    <li
                      key={`${mod}-${mi}`}
                      className={cn(
                        "inline-flex items-center rounded-full border border-[hsl(var(--hairline))]",
                        "bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-xs text-muted-foreground transition"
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
