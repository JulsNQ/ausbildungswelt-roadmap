import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, HelpCircle, Search, Sparkles, X } from "lucide-react";

import type { FaqEntry, GlossaryEntry } from "@/types";
import { faqs, glossary } from "@/data/knowledge";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

// ---------------------------------------------------------------------------
// Such-Hook (Stub)
// ---------------------------------------------------------------------------
// TODO: echte KI-Wissensdatenbank anbinden (fetch /api/knowledge) — aktuell lokale Suche.
// Sobald ein Backend existiert, kann diese Funktion serverseitig RAG/Embeddings
// nutzen und z. B. semantisch passende Glossar- und FAQ-Treffer zurückgeben.
export interface KnowledgeSearchResult {
  glossary: GlossaryEntry[];
  faqs: FaqEntry[];
}

/**
 * Hook-Stub für die spätere KI-Anbindung. Aktuell rein lokal/synchron unter der
 * Haube, aber bereits async signiert, damit der spätere Fetch-Umbau drop-in ist.
 */
export async function searchKnowledge(
  q: string,
): Promise<KnowledgeSearchResult> {
  // TODO: hier später `await fetch("/api/knowledge?q=" + encodeURIComponent(q))`.
  const query = normalize(q);
  return {
    glossary: query
      ? glossary.filter((g) => matchesGlossary(g, query))
      : glossary,
    faqs: query ? faqs.filter((f) => matchesFaq(f, query)) : faqs,
  };
}

// ---------------------------------------------------------------------------
// Lokale Such-Helfer (deutsch, case-insensitive, Substring + Umlaut-tolerant)
// ---------------------------------------------------------------------------
/** Normalisiert für die Suche: lower-case + Umlaute/ß entschärfen + trim. */
function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .trim();
}

function matchesGlossary(entry: GlossaryEntry, query: string): boolean {
  const haystack = normalize(
    [entry.term, entry.definition, ...(entry.related ?? [])].join(" "),
  );
  return haystack.includes(query);
}

function matchesFaq(entry: FaqEntry, query: string): boolean {
  const haystack = normalize(
    [entry.q, entry.a, ...(entry.tags ?? [])].join(" "),
  );
  return haystack.includes(query);
}

// Relevanz-Score für bessere Trefferreihung (Titel/Begriff > Tags > Fließtext).
function scoreGlossary(entry: GlossaryEntry, query: string): number {
  const term = normalize(entry.term);
  let s = 0;
  if (term === query) s += 100;
  if (term.startsWith(query)) s += 40;
  if (term.includes(query)) s += 20;
  if (normalize((entry.related ?? []).join(" ")).includes(query)) s += 8;
  if (normalize(entry.definition).includes(query)) s += 4;
  return s;
}

function scoreFaq(entry: FaqEntry, query: string): number {
  let s = 0;
  const q = normalize(entry.q);
  if (q.includes(query)) s += 40;
  if (q.startsWith(query)) s += 20;
  if (normalize((entry.tags ?? []).join(" ")).includes(query)) s += 12;
  if (normalize(entry.a).includes(query)) s += 4;
  return s;
}

// ---------------------------------------------------------------------------
// Komponente
// ---------------------------------------------------------------------------
export interface KnowledgeBaseProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Tab = "faq" | "glossar";

// Vorschläge, die die neuen Wissens-Themen schnell auffindbar machen.
// Jeder Eintrag setzt Suchbegriff + passenden Tab.
const SUGGESTIONS: { label: string; query: string; tab: Tab }[] = [
  { label: "Orderflow Mastery vs. Mastermind", query: "orderflow mastery", tab: "faq" },
  { label: "Welche Tutorials zuerst", query: "tutorials", tab: "faq" },
  { label: "Aufzeichnung vs. live", query: "aufzeichnung", tab: "faq" },
  { label: "Was ist das Fundament", query: "fundament", tab: "faq" },
  { label: "Prüfungssystem", query: "prüfung", tab: "faq" },
  { label: "Wege kombinieren", query: "kombinieren", tab: "faq" },
  { label: "Mastermind-exklusiv", query: "exklusiv", tab: "faq" },
  { label: "Bias", query: "bias", tab: "glossar" },
];

function KnowledgeBase({ open, onOpenChange }: KnowledgeBaseProps) {
  const [query, setQuery] = React.useState("");
  const [tab, setTab] = React.useState<Tab>("faq");
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Gefilterte Daten (lokal, memoisiert). Leere Suche = alles.
  const q = normalize(query);
  const filteredGlossary = React.useMemo(
    () =>
      q
        ? glossary
            .map((g) => ({ g, s: scoreGlossary(g, q) }))
            .filter((x) => x.s > 0)
            .sort((a, b) => b.s - a.s)
            .map((x) => x.g)
        : glossary,
    [q],
  );
  const filteredFaqs = React.useMemo(
    () =>
      q
        ? faqs
            .map((f) => ({ f, s: scoreFaq(f, q) }))
            .filter((x) => x.s > 0)
            .sort((a, b) => b.s - a.s)
            .map((x) => x.f)
        : faqs,
    [q],
  );

  // Bei jedem Öffnen Suche/Tab zurücksetzen.
  React.useEffect(() => {
    if (open) {
      setQuery("");
      setTab("faq");
    }
  }, [open]);

  /** Klick auf einen related-Chip: ins Glossar wechseln, danach Begriff filtern & hinscrollen. */
  function handleRelatedClick(term: string) {
    setTab("glossar");
    setQuery(term);
    // Scroll an den Anfang der (gefilterten) Liste.
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /** Klick auf einen Vorschlag-Chip: passenden Tab wählen, Suche setzen, hochscrollen. */
  function handleSuggestionClick(suggestion: { query: string; tab: Tab }) {
    setTab(suggestion.tab);
    setQuery(suggestion.query);
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const activeList = tab === "faq" ? filteredFaqs : filteredGlossary;
  const isEmpty = activeList.length === 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[80vh] max-h-[760px] w-full max-w-3xl flex-col overflow-hidden p-0">
        {/* Ein gemeinsamer Scroll-Container — Suche/Vorschläge/Tabs scrollen mit. */}
        <ScrollArea ref={scrollRef} className="flex-1">
        {/* Kopf: Titel + Schließen (bleibt oben sichtbar) */}
        <DialogHeader className="sticky top-0 z-20 flex-row items-start justify-between gap-4 border-b border-[hsl(var(--hairline))] glass-strong p-5">
          <div className="flex flex-col gap-1.5">
            <DialogTitle className="flex flex-wrap items-center gap-2 font-display font-extrabold tracking-tight">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/12 text-primary">
                <BookOpen className="h-3.5 w-3.5" aria-hidden />
              </span>
              Wissensdatenbank
              <span className="eyebrow inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-primary shadow-glow-sm">
                <Sparkles className="h-3 w-3" /> KI-gestützt
              </span>
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              KI-gestützte Suche durch häufige Fragen und Fachbegriffe der Ausbildung.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Schließen"
            className="rounded-xl p-1.5 text-muted-foreground transition-all hover:bg-[hsl(0_0%_100%/0.04)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </DialogHeader>

        {/* Suchfeld */}
        <div className="border-b border-[hsl(var(--hairline))] p-5 pb-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Begriff oder Frage suchen … (z. B. Orderflow, Bias, Prüfung)"
              className="pl-9 pr-9"
              aria-label="Wissensdatenbank durchsuchen"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Suche leeren"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground transition-all hover:bg-[hsl(0_0%_100%/0.04)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            ) : null}
          </div>

          {/* Themen-Vorschläge */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => handleSuggestionClick(s)}
                className="rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-xs font-medium text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Tab-Umschalter */}
          <div className="mt-4 flex items-center gap-1 rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-1">
            <TabButton
              active={tab === "faq"}
              onClick={() => setTab("faq")}
              icon={<HelpCircle className="h-4 w-4" aria-hidden />}
              label="Häufige Fragen"
              count={filteredFaqs.length}
            />
            <TabButton
              active={tab === "glossar"}
              onClick={() => setTab("glossar")}
              icon={<BookOpen className="h-4 w-4" aria-hidden />}
              label="Glossar"
              count={filteredGlossary.length}
            />
          </div>
        </div>

        {/* Inhalt */}
        <div className="px-5 py-4">
          {isEmpty ? (
            <EmptyState query={query} />
          ) : tab === "faq" ? (
            <FaqList items={filteredFaqs} query={q} />
          ) : (
            <GlossaryList
              items={filteredGlossary}
              query={q}
              onRelatedClick={handleRelatedClick}
            />
          )}
        </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Tab-Button
// ---------------------------------------------------------------------------
interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count: number;
}

function TabButton({ active, onClick, icon, label, count }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-1.5 text-sm font-medium transition-all",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "glass text-foreground shadow-glow-sm"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {icon}
      <span>{label}</span>
      <Badge
        variant={active ? "secondary" : "outline"}
        className="ml-0.5 px-1.5 nums"
      >
        {count}
      </Badge>
    </button>
  );
}

// ---------------------------------------------------------------------------
// FAQ-Liste (Accordion)
// ---------------------------------------------------------------------------
function FaqList({ items, query }: { items: FaqEntry[]; query: string }) {
  // Bei aktiver Suche alle Treffer aufklappen, sonst alles eingeklappt.
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    setOpenIndex(null);
  }, [query]);

  return (
    <ul className="flex flex-col gap-2">
      {items.map((faq, i) => {
        const isOpen = query ? true : openIndex === i;
        return (
          <li
            key={faq.q}
            className="overflow-hidden rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] transition-all hover:border-[hsl(var(--glass-border))]"
          >
            <button
              type="button"
              onClick={() =>
                setOpenIndex((prev) => (prev === i ? null : i))
              }
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[hsl(0_0%_100%/0.03)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <span className="font-display text-sm font-bold tracking-tight text-foreground">
                {faq.q}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
                aria-hidden
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pt-0">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                    {faq.tags && faq.tags.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {faq.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Glossar-Liste
// ---------------------------------------------------------------------------
function GlossaryList({
  items,
  query,
  onRelatedClick,
}: {
  items: GlossaryEntry[];
  query: string;
  onRelatedClick: (term: string) => void;
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((entry) => (
        <li
          key={entry.term}
          className="rounded-2xl border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.02)] p-4 transition-all hover:border-[hsl(var(--glass-border))]"
        >
          <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
            {highlight(entry.term, query)}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {entry.definition}
          </p>
          {entry.related && entry.related.length > 0 ? (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="eyebrow text-muted-foreground">Verwandt</span>
              {entry.related.map((rel) => (
                <button
                  key={rel}
                  type="button"
                  onClick={() => onRelatedClick(rel)}
                  className="rounded-full border border-[hsl(var(--hairline))] bg-[hsl(0_0%_100%/0.03)] px-2.5 py-1 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {rel}
                </button>
              ))}
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** Hebt den Suchtreffer im Begriff dezent hervor (Umlaut-tolerant). */
function highlight(text: string, query: string): React.ReactNode {
  if (!query) return text;
  const haystack = normalize(text);
  const idx = haystack.indexOf(query);
  if (idx < 0) return text;
  // Da normalize() die Länge nicht verändert (1:1-Ersetzungen außer ß),
  // wird bei ß auf Hervorhebung verzichtet, um Index-Versatz zu vermeiden.
  if (text.length !== haystack.length) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded-sm bg-primary/20 px-0.5 text-primary">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

// ---------------------------------------------------------------------------
// Leerer Zustand
// ---------------------------------------------------------------------------
function EmptyState({ query }: { query: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="glass rounded-full p-3">
        <Search className="h-5 w-5 text-muted-foreground" aria-hidden />
      </div>
      <div>
        <p className="font-display text-sm font-bold tracking-tight text-foreground">
          Keine Treffer gefunden
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {query
            ? `Für „${query}" gibt es hier nichts. Versuche einen anderen Begriff.`
            : "Hier ist noch nichts hinterlegt."}
        </p>
      </div>
    </div>
  );
}

export default KnowledgeBase;
