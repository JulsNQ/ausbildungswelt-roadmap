import { motion } from "framer-motion";
import { BookOpen, Eye, Repeat2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const badges: { icon: typeof Eye; label: string }[] = [
  { icon: Repeat2, label: "Videos 2× ansehen" },
  { icon: BookOpen, label: "Theorie → Praxis" },
  { icon: CheckCircle2, label: "Erst verstehen, dann abschließen" },
];

export default function IntroHowTo({ intro }: { intro: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-2xl border border-border bg-card-elevated shadow-sm"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
            <Eye className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Dein Wegweiser
            </p>
            <h2 className="mt-0.5 text-lg font-semibold leading-tight tracking-tight text-foreground sm:text-xl">
              So funktioniert der Leitfaden
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {intro}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {badges.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border border-border",
                "bg-background-secondary px-3 py-1.5 text-xs font-medium text-foreground",
              )}
            >
              <Icon className="h-3.5 w-3.5 text-primary" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
