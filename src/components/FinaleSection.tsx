import { motion } from "framer-motion";
import { Trophy, Layers, Users } from "lucide-react";
import type { TheoryGroup } from "@/data/phases";

interface FinaleData {
  title: string;
  body: string;
  theory: TheoryGroup[];
}

export default function FinaleSection({
  data,
  buddyNote,
}: {
  data: FinaleData;
  buddyNote: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-2xl border border-border bg-card-elevated shadow-sm"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
            <Trophy className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Abschluss
            </p>
            <h2 className="mt-0.5 text-lg font-semibold leading-tight tracking-tight text-foreground sm:text-xl">
              {data.title}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {data.body}
        </p>

        {data.theory.length > 0 && (
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Layers className="h-4 w-4 text-primary" />
              Theorie
            </div>
            <div className="space-y-3">
              {data.theory.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-sm font-semibold text-foreground">
                      {group.group}
                    </h3>
                    {(group.lessonCount != null || group.durationLabel) && (
                      <span className="text-xs text-muted-foreground">
                        {[
                          group.lessonCount != null
                            ? `${group.lessonCount} Lektionen`
                            : null,
                          group.durationLabel ?? null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    )}
                  </div>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.modules.map((module) => (
                      <li
                        key={module}
                        className="rounded-md border border-border bg-background-secondary px-2 py-1 text-xs text-foreground"
                      >
                        {module}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-primary/30 bg-primary/8 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Users className="h-4 w-4" />
            Buddy-Gruppe
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {buddyNote}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
