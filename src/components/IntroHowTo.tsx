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
      className="glass-strong relative overflow-hidden rounded-2xl"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary shadow-glow-sm">
            <Eye className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="eyebrow text-muted-foreground">
              Dein Wegweiser
            </p>
            <h2 className="mt-1 font-display text-xl font-extrabold leading-tight tracking-tight text-foreground sm:text-2xl">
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
                "inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--hairline))]",
                "bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-xs font-medium text-foreground transition hover:-translate-y-0.5",
              )}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary">
                <Icon className="h-3.5 w-3.5" />
              </span>
              {label}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
