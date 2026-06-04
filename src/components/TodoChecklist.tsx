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
        <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <ListChecks className="size-4 text-primary" aria-hidden />
          To-Do
        </h3>
        <span className="text-xs font-medium tabular-nums text-muted-foreground">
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
                  "group flex w-full items-start gap-3 rounded-lg border border-border",
                  "bg-card px-3 py-2.5 text-left transition-colors",
                  "hover:bg-card-elevated focus-visible:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-primary/50"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                    checked
                      ? "border-[#22c55e] bg-[#22c55e] text-white"
                      : "border-border bg-background-secondary text-transparent group-hover:border-primary/60"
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
                      ? "font-medium text-[#22c55e]"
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
