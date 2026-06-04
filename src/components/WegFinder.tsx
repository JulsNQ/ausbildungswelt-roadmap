import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, ArrowLeft, RotateCcw, ChevronRight, Users, Sparkles } from "lucide-react";
import type { Curriculum, TrackId, Track } from "@/types";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { wegFinderQuestions, scoreWege } from "@/data/wegfinder";

interface WegFinderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  curriculum: Curriculum;
  onOpenWeg: (track: TrackId) => void;
}

export function WegFinder({ open, onOpenChange, curriculum, onOpenWeg }: WegFinderProps) {
  const total = wegFinderQuestions.length;
  const [step, setStep] = useState(0); // 0..total-1 = Frage, total = Ergebnis
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(total).fill(null));

  const tm = useMemo(
    () => Object.fromEntries(curriculum.tracks.map((t) => [t.id, t])) as Record<string, Track>,
    [curriculum]
  );

  function reset() {
    setStep(0);
    setAnswers(Array(total).fill(null));
  }
  function close() {
    onOpenChange(false);
    // kurz verzögert zurücksetzen, damit es beim Schließen nicht "springt"
    setTimeout(reset, 200);
  }
  function pick(optIndex: number) {
    const next = answers.slice();
    next[step] = optIndex;
    setAnswers(next);
    setStep((s) => s + 1);
  }

  const ranking = useMemo(() => scoreWege(answers), [answers]);
  const top = ranking[0];
  const runnerUp = ranking[1];
  const isResult = step >= total;
  const progressPct = Math.round((Math.min(step, total) / total) * 100);

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(true) : close())}>
      <DialogContent className="max-w-xl overflow-hidden p-0">
        {/* Header */}
        <div className="flex items-center gap-2 border-b border-border px-5 py-4">
          <Compass className="h-5 w-5 text-primary" />
          <h2 className="text-base font-extrabold text-foreground">Welcher Weg passt zu dir?</h2>
          <span className="ml-auto text-xs text-muted-foreground">
            {isResult ? "Ergebnis" : `Frage ${step + 1} / ${total}`}
          </span>
        </div>

        {/* Progress */}
        <div className="h-1 w-full bg-secondary">
          <div className="h-full bg-primary transition-all" style={{ width: `${isResult ? 100 : progressPct}%` }} />
        </div>

        <div className="p-5">
          <AnimatePresence mode="wait">
            {!isResult ? (
              <motion.div
                key={`q-${step}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.18 }}
              >
                <h3 className="mb-4 text-lg font-bold text-foreground">{wegFinderQuestions[step].q}</h3>
                <div className="space-y-2.5">
                  {wegFinderQuestions[step].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => pick(i)}
                      className="group flex w-full items-center gap-3 rounded-lg border border-border bg-background-secondary px-4 py-3 text-left text-sm font-medium text-foreground transition hover:border-primary/50 hover:bg-card-elevated"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-[11px] font-bold text-muted-foreground group-hover:border-primary/50 group-hover:text-primary">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="flex-1">{opt.label}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
                    </button>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <button
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground transition enabled:hover:text-foreground disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" /> Zurück
                  </button>
                  <span className="text-xs text-muted-foreground">Wähle eine Antwort</span>
                </div>
              </motion.div>
            ) : (
              <ResultView
                key="result"
                top={tm[top.track]}
                runnerUp={tm[runnerUp.track]}
                onOpenWeg={(t) => { onOpenWeg(t); close(); }}
                onReset={reset}
              />
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ResultView({
  top, runnerUp, onOpenWeg, onReset,
}: { top: Track; runnerUp: Track; onOpenWeg: (t: TrackId) => void; onReset: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }}>
      <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
        <Sparkles className="h-4 w-4" style={{ color: top.color }} /> Dein empfohlener Weg
      </div>
      <h3 className="text-2xl font-extrabold" style={{ color: top.color }}>{top.name}</h3>
      {top.forWhom && (
        <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold" style={{ color: top.color }}>
          <Users className="h-4 w-4" /> {top.forWhom}
        </div>
      )}
      {top.why && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{top.why}</p>}

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => onOpenWeg(top.id)}
          className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold text-black transition hover:gap-2.5"
          style={{ background: top.color }}
        >
          {top.name} öffnen <ChevronRight className="h-4 w-4" />
        </button>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-card-elevated hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" /> Nochmal
        </button>
      </div>

      {runnerUp && runnerUp.id !== top.id && (
        <div className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
          Auch interessant:{" "}
          <button onClick={() => onOpenWeg(runnerUp.id)} className="font-semibold underline-offset-2 hover:underline" style={{ color: runnerUp.color }}>
            {runnerUp.name}
          </button>
          {runnerUp.forWhom ? ` — ${runnerUp.forWhom.toLowerCase()}.` : "."}
        </div>
      )}

      <p className="mt-4 text-[11px] text-muted-foreground">
        Tipp: Kein Weg ist „falsch" — viele kombinieren später mehrere. Das Fundament gilt für alle.
      </p>
    </motion.div>
  );
}

export default WegFinder;
