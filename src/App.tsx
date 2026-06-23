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
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | undefined>(undefined);
  const [chatOpen, setChatOpen] = React.useState(false);
  const [kbOpen, setKbOpen] = React.useState(false);

  // Tier (Paket-Zugang): 'beide' = Orderflow Mastery, 'mastermind' = voller Zugang.
  const [tier, setTier] = React.useState<UserProgress["tier"]>(sampleProgress.tier);

  // Demo-Modus: statischer sampleProgress, tier umschaltbar. Im Host kommt progress per Prop.
  const progress = React.useMemo<UserProgress>(() => ({ ...sampleProgress, tier }), [tier]);

  // "Fortsetzen"-Event aus dem Lotsen/Host.
  React.useEffect(() => {
    function onContinue(e: Event) {
      const nodeId = (e as CustomEvent<{ nodeId?: string }>).detail?.nodeId;
      if (nodeId) setSelectedNodeId(nodeId);
      else setChatOpen(true);
    }
    window.addEventListener("abw:continue", onContinue);
    return () => window.removeEventListener("abw:continue", onContinue);
  }, []);

  const selectedNode = curriculum.nodes.find((n) => n.id === selectedNodeId) ?? null;

  return (
    <div className="tv relative min-h-screen bg-background text-foreground">
      <ProgressHeader
        curriculum={curriculum}
        progress={progress}
        tier={tier}
        onTierChange={setTier}
        onOpenChat={() => setChatOpen(true)}
        onOpenKB={() => setKbOpen(true)}
      />

      <main className="relative">
        <PhaseRoadmap
          onSelectNode={setSelectedNodeId}
          completedNodeIds={progress.completedNodeIds}
          tier={tier}
        />
      </main>

      {/* Modul-Detail (Sheet rechts) */}
      <ModuleDetail
        node={selectedNode}
        curriculum={curriculum}
        progress={progress}
        onClose={() => setSelectedNodeId(undefined)}
        onJumpTo={setSelectedNodeId}
      />

      {/* Roadmap-Lotse (Chat) */}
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
