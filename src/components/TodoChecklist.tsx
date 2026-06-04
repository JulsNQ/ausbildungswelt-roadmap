"use client";

import { motion } from "framer-motion";
import { Check, ListChecks } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePhaseProgress, todoKey } from "@/lib/phase-progress";

interface TodoChecklistProps {
  phaseId: string;
  todos: string[];
}

/**
 * Abhakbare To-Do-Liste einer Phase. Jede Zeile lässt sich per Klick
 * umschalten; der Fortschritt wird über usePhaseProgress in localStorage
 * persistiert. Erledigte To-Dos werden nur grün markiert (kein Durchstreichen).
 * Überschrift "To-Do" zeigt den Fortschritt (x/y).
 */
export default function TodoChecklist({ phaseId, todos }: TodoChecklistProps) {
  const { isTodoDone, toggleTodo } = usePhaseProgress();

  if (todos.length === 0) return null;

  const total = todos.length;
  const done = todos.reduce(
    (acc, _, i) => acc + (isTodoDone(todoKey(phaseId, i)) ? 1 : 0),
    0
  );

  return (
    <section aria-label="To-Do">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-foreground">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary">
            <ListChecks className="h-3.5 w-3.5" aria-hidden />
          </span>
          To-Do
        </h3>
        <span className="nums font-mono text-xs font-medium text-muted-foreground">
          {done}/{total}
        </span>
      </div>

      <ul className="space-y-1.5">
        {todos.map((todo, i) => {
          const key = todoKey(phaseId, i);
          const checked = isTodoDone(key);
          return (
            <li key={key}>
              <button
                type="button"
                onClick={() => toggleTodo(key)}
                aria-pressed={checked}
                className={cn(
                  "group flex w-full items-start gap-3 rounded-xl border border-[hsl(var(--hairline))]",
                  "bg-[hsl(0_0%_100%/0.02)] px-3 py-2.5 text-left transition-all",
                  "hover:-translate-y-0.5 hover:bg-[hsl(0_0%_100%/0.04)] focus-visible:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-primary/50",
                  checked && "border-success/25 bg-success/5"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all",
                    checked
                      ? "border-success bg-success text-white shadow-glow-success"
                      : "border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] text-transparent group-hover:border-primary/60"
                  )}
                  aria-hidden
                >
                  <motion.span
                    initial={false}
                    animate={{ scale: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </motion.span>
                </span>

                <span
                  className={cn(
                    "min-w-0 break-words text-sm transition-colors",
                    checked
                      ? "font-medium text-success"
                      : "text-foreground"
                  )}
                >
                  {todo}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
