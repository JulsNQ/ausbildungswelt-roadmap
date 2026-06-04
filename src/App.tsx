import * as React from "react";

import { curriculum } from "@/data/curriculum";
import { sampleProgress } from "@/data/progress";
import type { UserProgress } from "@/types";

import ProgressHeader from "@/components/ProgressHeader";
import PhaseRoadmap from "@/components/PhaseRoadmap";
import ModuleDetail from "@/components/ModuleDetail";
import SupportChat from "@/components/SupportChat";
import KnowledgeBase from "@/components/KnowledgeBase";

export default function App() {
  const [selectedNodeId, setSelectedNodeId] = React.useState<
    string | undefined
  >(undefined);
  const [chatOpen, setChatOpen] = React.useState(false);
  const [kbOpen, setKbOpen] = React.useState(false);

  // Tier (Paket-Zugang) lokal umschaltbar: 'beide' = Orderflow Mastery (Basis),
  // 'mastermind' = voller Mastermind-Zugang. Init aus sampleProgress.
  const [tier, setTier] = React.useState<UserProgress["tier"]>(
    sampleProgress.tier,
  );

  // Im Demo-Modus arbeiten wir mit dem statischen sampleProgress, überschreiben
  // aber das tier mit dem umschaltbaren State.
  // Im Host (echte App) kommt progress per Prop/Context herein (siehe INTEGRATION.md).
  const progress = React.useMemo<UserProgress>(
    () => ({ ...sampleProgress, tier }),
    [tier],
  );

  // "Fortsetzen" aus dem Header: zur aktuellen Station springen bzw.
  // ersatzweise den Lotsen öffnen, wenn keine aktive Station gesetzt ist.
  React.useEffect(() => {
    function onContinue(e: Event) {
      const nodeId = (e as CustomEvent<{ nodeId?: string }>).detail?.nodeId;
      if (nodeId) {
        setSelectedNodeId(nodeId);
      } else {
        setChatOpen(true);
      }
    }
    window.addEventListener("abw:continue", onContinue);
    return () => window.removeEventListener("abw:continue", onContinue);
  }, []);

  const selectedNode =
    curriculum.nodes.find((n) => n.id === selectedNodeId) ?? null;

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Atmosphärischer Hintergrund: Glow + feines Raster + Grain + Vignette */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-glow" />
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-grain" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <ProgressHeader
        curriculum={curriculum}
        progress={progress}
        tier={tier}
        onTierChange={setTier}
        onOpenChat={() => setChatOpen(true)}
        onOpenKB={() => setKbOpen(true)}
      />

      <main className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <PhaseRoadmap onSelectNode={setSelectedNodeId} />
      </main>

      {/* Modul-Detail (Sheet rechts) */}
      <ModuleDetail
        node={selectedNode}
        curriculum={curriculum}
        progress={progress}
        onClose={() => setSelectedNodeId(undefined)}
        onJumpTo={setSelectedNodeId}
      />

      {/* Support-Chat / Roadmap-Lotse */}
      <SupportChat
        curriculum={curriculum}
        progress={progress}
        open={chatOpen}
        onOpenChange={setChatOpen}
        onJumpTo={(id) => setSelectedNodeId(id)}
      />

      {/* Wissensdatenbank */}
      <KnowledgeBase open={kbOpen} onOpenChange={setKbOpen} />
    </div>
  );
}
