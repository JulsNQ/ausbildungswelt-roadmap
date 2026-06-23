"use client";

// Support-Chat-Panel der Ausbildungswelt-Roadmap.
//
// Rechts einschwebendes Sheet mit Nachrichtenverlauf (User/Assistant-Bubbles),
// Quick-Reply-Buttons für die Standardfragen und einer Eingabezeile.
// nodeRefs einer Assistant-Antwort werden als klickbare Chips gerendert, die
// über onJumpTo(id) zur jeweiligen Station springen.
//
// Die Antworten kommen aus der lokalen Engine in "@/lib/assistant"
// (KEIN Netzwerk – siehe dortiges TODO für die spätere LLM-Anbindung).

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Bot,
  ChevronDown,
  Compass,
  GraduationCap,
  Layers,
  ListOrdered,
  MapPin,
  MessageCircleQuestion,
  PlayCircle,
  Sparkles,
  User2,
  X,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { askAssistant } from "@/lib/assistant";
import { phases, type LeitfadenPhase } from "@/data/phases";
import { currentPhaseNumber, isPhaseComplete } from "@/lib/phase-progress";
import { cn } from "@/lib/utils";
import type {
  ChatMessage,
  Curriculum,
  Tier,
  UserProgress,
} from "@/types";

/** Liest den gewählten Zugang (Tier) aus localStorage. */
function readTier(): Tier {
  try {
    const t = localStorage.getItem("abw:tier");
    if (t === "mastermind") return "mastermind";
  } catch { /* ignore */ }
  return "beide";
}

/** Parst eine Phasen-Referenz "phase:N" → N. */
function parsePhaseRef(ref: string): number | null {
  const m = /^phase:(\d{1,2})$/.exec(ref);
  return m ? Number(m[1]) : null;
}

export interface SupportChatProps {
  curriculum: Curriculum;
  progress: UserProgress;
  onJumpTo: (id: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Standardfragen als Quick-Replies.
const QUICK_REPLIES: { label: string; question: string; icon: React.ElementType }[] =
  [
    {
      label: "Wo fange ich an?",
      question: "Wo fange ich an?",
      icon: MapPin,
    },
    {
      label: "Was kommt als Nächstes?",
      question: "Was kommt als Nächstes?",
      icon: Compass,
    },
    {
      label: "Welche Tutorials zuerst?",
      question: "Welche Tutorials zuerst?",
      icon: ListOrdered,
    },
    {
      label: "Orderflow Mastery vs. Mastermind?",
      question: "Unterschied Orderflow Mastery vs. Mastermind?",
      icon: Layers,
    },
    {
      label: "Wann Aufzeichnung, wann live?",
      question: "Wann schaue ich Aufzeichnungen und wann bin ich live dabei?",
      icon: PlayCircle,
    },
    {
      label: "Welcher Weg passt zu mir?",
      question: "Welcher Weg passt zu mir?",
      icon: Sparkles,
    },
    {
      label: "Erklär mir BIAS Mastery",
      question: "Erklär mir BIAS Mastery",
      icon: GraduationCap,
    },
    {
      label: "Wann live bei Webinaren?",
      question: "Wann bin ich live bei Webinaren?",
      icon: MessageCircleQuestion,
    },
  ];

let msgSeq = 0;
function newUserMessage(content: string): ChatMessage {
  msgSeq += 1;
  return { id: `user-${Date.now()}-${msgSeq}`, role: "user", content };
}

/** Baut die kontextbezogene Begrüßung aus der aktuellen Phase. */
function buildGreeting(currentPhase: number): ChatMessage {
  const p = phases.find((x) => x.number === currentPhase) ?? phases[0];
  return {
    id: "greeting",
    role: "assistant",
    content: [
      "Hi! Ich bin dein Roadmap-Lotse. 🧭",
      "",
      `Du bist gerade bei **Phase ${p.number}: ${p.title}**.`,
      "",
      "Frag mich, wo du anfängst, was als Nächstes kommt, welche Tutorials zuerst dran sind – oder lass dir eine Phase erklären. Nutz gern die Schnellfragen.",
    ].join("\n"),
    nodeRefs: [`phase:${p.number}`],
  };
}

// ---------------------------------------------------------------------------
// Leichtgewichtiges Markdown-Rendering (nur **fett** + _kursiv_).
// Bewusst minimal gehalten – die Engine liefert nur diese beiden Marker.
// ---------------------------------------------------------------------------
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  // Split an **bold** und _italic_.
  const regex = /(\*\*[^*]+\*\*|_[^_]+_)/g;
  const parts = text.split(regex);
  parts.forEach((part, i) => {
    if (!part) return;
    if (part.startsWith("**") && part.endsWith("**")) {
      out.push(
        <strong key={`${keyPrefix}-b-${i}`} className="font-display font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>,
      );
    } else if (part.startsWith("_") && part.endsWith("_")) {
      out.push(
        <em key={`${keyPrefix}-i-${i}`} className="italic text-muted-foreground">
          {part.slice(1, -1)}
        </em>,
      );
    } else {
      out.push(<React.Fragment key={`${keyPrefix}-t-${i}`}>{part}</React.Fragment>);
    }
  });
  return out;
}

function MessageContent({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {lines.map((line, i) =>
        line.trim() === "" ? (
          <div key={`sp-${i}`} className="h-1" aria-hidden />
        ) : (
          <p key={`ln-${i}`}>{renderInline(line, `ln-${i}`)}</p>
        ),
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Node-Ref-Chips
// ---------------------------------------------------------------------------
function PhaseChips({
  nodeRefs,
  onJump,
}: {
  nodeRefs: string[];
  onJump: (n: number) => void;
}) {
  const items = nodeRefs
    .map(parsePhaseRef)
    .filter((n): n is number => n != null)
    .map((n) => phases.find((p) => p.number === n))
    .filter((p): p is LeitfadenPhase => Boolean(p));

  if (items.length === 0) return null;

  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {items.map((p) => (
        <button
          key={p.number}
          type="button"
          onClick={() => onJump(p.number)}
          className={cn(
            "group inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1",
            "text-xs font-medium text-card-foreground transition-all hover:-translate-y-0.5 hover:bg-[hsl(0_0%_100%/0.06)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
          )}
          title={`Zu Phase ${p.number} springen`}
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-glow-sm" aria-hidden />
          <span className="max-w-[12rem] truncate">Phase {p.number}: {p.title}</span>
          <MapPin className="h-3 w-3 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
        </button>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Einzelne Nachricht
// ---------------------------------------------------------------------------
function MessageBubble({
  message,
  onJumpTo,
}: {
  message: ChatMessage;
  onJumpTo: (n: number) => void;
}) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={cn("flex gap-2.5", isUser ? "justify-end" : "justify-start")}
    >
      {!isUser && (
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary shadow-glow-sm">
          <Bot className="h-4 w-4" />
        </div>
      )}

      <div
        className={cn(
          "max-w-[82%] rounded-2xl px-3.5 py-2.5",
          isUser
            ? "rounded-br-md bg-gradient-to-b from-primary-glow to-primary text-primary-foreground shadow-glow-sm"
            : "glass rounded-bl-md text-card-foreground",
        )}
      >
        <MessageContent content={message.content} />
        {!isUser && message.nodeRefs && (
          <PhaseChips nodeRefs={message.nodeRefs} onJump={onJumpTo} />
        )}
      </div>

      {isUser && (
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] text-foreground">
          <User2 className="h-4 w-4" />
        </div>
      )}
    </motion.div>
  );
}

// Tippindikator während die (lokale) Engine antwortet.
function TypingIndicator() {
  return (
    <div className="flex gap-2.5">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary shadow-glow-sm">
        <Bot className="h-4 w-4" />
      </div>
      <div className="glass flex items-center gap-1 rounded-2xl rounded-bl-md px-3.5 py-3">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hauptkomponente
// ---------------------------------------------------------------------------
function SupportChat({
  open,
  onOpenChange,
  progress,
}: SupportChatProps) {
  const passed = new Set(progress.completedNodeIds);
  const currentPhase = currentPhaseNumber(phases, passed);
  const donePhases = phases.filter((p) => isPhaseComplete(p, passed)).map((p) => p.number);
  const tier = readTier();

  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [isThinking, setIsThinking] = React.useState(false);
  // Schnellfragen anfangs ausgeblendet → mehr Platz für den Chat.
  const [showQuick, setShowQuick] = React.useState(false);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Begrüßung initialisieren / aktualisieren, solange noch nicht gechattet wurde.
  React.useEffect(() => {
    setMessages((prev) => {
      const hasUserMessage = prev.some((m) => m.role === "user");
      if (hasUserMessage) return prev;
      return [buildGreeting(currentPhase)];
    });
  }, [currentPhase]);

  // Nach unten scrollen, wenn neue Nachrichten dazukommen.
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isThinking]);

  // Fokus auf Eingabe nur auf Desktop (feiner Zeiger) – auf Mobile würde sonst
  // sofort die Tastatur aufpoppen und reinzoomen.
  React.useEffect(() => {
    if (!open) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 280);
    return () => window.clearTimeout(t);
  }, [open]);

  const send = React.useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || isThinking) return;

      setInput("");
      setMessages((prev) => [...prev, newUserMessage(text)]);
      setIsThinking(true);

      try {
        const reply = await askAssistant(text, { currentPhase, donePhases, tier });
        setMessages((prev) => [...prev, reply]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: "assistant",
            content:
              "Da ist etwas schiefgelaufen. Versuch es bitte noch einmal.",
          },
        ]);
      } finally {
        setIsThinking(false);
      }
    },
    [currentPhase, donePhases, tier, isThinking],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  // Sprung zu einer Phase: per CustomEvent an die Roadmap melden und Chat schließen.
  const handleJump = (n: number) => {
    window.dispatchEvent(new CustomEvent("abw:gotoPhase", { detail: { phase: n } }));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange} side="right">
      <SheetContent className="max-w-md">
        <SheetHeader>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary shadow-glow-sm">
              <Bot className="h-5 w-5" />
            </div>
            <div className="flex min-w-0 flex-col">
              <SheetTitle className="font-display font-bold tracking-tight">Roadmap-Lotse</SheetTitle>
              <span className="eyebrow text-muted-foreground">
                Hilft dir bei der Orientierung
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Chat schließen"
              className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[hsl(var(--glass-border))] text-muted-foreground transition hover:bg-[hsl(0_0%_100%/0.04)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </SheetHeader>

        {/* Nachrichtenliste */}
        <ScrollArea ref={scrollRef} className="flex-1 px-4 py-4">
          <div className="flex flex-col gap-4">
            {messages.map((m) => (
              <MessageBubble
                key={m.id}
                message={m}
                onJumpTo={handleJump}
              />
            ))}
            <AnimatePresence>{isThinking && <TypingIndicator />}</AnimatePresence>
          </div>
        </ScrollArea>

        {/* Quick-Replies – ein-/ausklappbar, anfangs zu */}
        <div className="border-t border-[hsl(var(--hairline))] px-4">
          <button
            type="button"
            onClick={() => setShowQuick((o) => !o)}
            aria-expanded={showQuick}
            className="eyebrow flex w-full items-center gap-2 py-2.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            Schnellfragen
            <ChevronDown className={cn("ml-auto h-4 w-4 transition", showQuick && "rotate-180")} />
          </button>
          <AnimatePresence initial={false}>
            {showQuick && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-1.5 pb-3 pt-0.5">
                  {QUICK_REPLIES.map((qr) => {
                    const Icon = qr.icon;
                    return (
                      <button
                        key={qr.label}
                        type="button"
                        disabled={isThinking}
                        onClick={() => {
                          setShowQuick(false);
                          void send(qr.question);
                        }}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] py-1 pl-1 pr-2.5",
                          "text-xs font-medium text-card-foreground transition-all hover:-translate-y-0.5 hover:bg-[hsl(0_0%_100%/0.06)]",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
                          "disabled:pointer-events-none disabled:opacity-50",
                        )}
                      >
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/12 text-primary">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        {qr.label}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Eingabe */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[hsl(var(--hairline))] p-4"
        >
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Frag mich etwas zur Roadmap…"
            aria-label="Nachricht an den Roadmap-Lotsen"
            disabled={isThinking}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isThinking || input.trim() === ""}
            aria-label="Senden"
            className="rounded-xl bg-gradient-to-b from-primary-glow to-primary text-primary-foreground shadow-glow-sm transition-all hover:-translate-y-px hover:shadow-glow disabled:translate-y-0 disabled:shadow-none"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}

export default SupportChat;
