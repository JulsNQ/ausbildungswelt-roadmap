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
      className="glass-strong relative overflow-hidden rounded-2xl"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary shadow-glow-sm">
            <Trophy className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="eyebrow text-primary">Abschluss</p>
            <h2 className="mt-1 font-display text-xl font-extrabold leading-tight tracking-tight text-foreground sm:text-2xl">
              {data.title}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {data.body}
        </p>

        {data.theory.length > 0 && (
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-display font-bold tracking-tight text-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary">
                <Layers className="h-3.5 w-3.5" />
              </span>
              Theorie
            </div>
            <div className="space-y-3">
              {data.theory.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4 transition hover:-translate-y-0.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
                      {group.group}
                    </h3>
                    {(group.lessonCount != null || group.durationLabel) && (
                      <span className="nums font-mono text-xs text-muted-foreground">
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
                        className="rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-xs text-foreground"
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

        <div className="mt-6 rounded-2xl border border-primary/25 bg-primary/5 p-4 shadow-glow-sm sm:p-5">
          <div className="flex items-center gap-2 text-sm font-display font-bold tracking-tight text-primary">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary">
              <Users className="h-3.5 w-3.5" />
            </span>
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
