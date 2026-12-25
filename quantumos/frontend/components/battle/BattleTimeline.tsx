import React from "react";
import { GlassCard } from "../ui/GlassCard";

interface BattleTimelineProps {
  currentPhase: "Idle" | "Plan" | "Battle" | "Judge" | "Validate" | "Done" | "Failed";
}

export function BattleTimeline({ currentPhase }: BattleTimelineProps) {
  const phases = ["Plan", "Battle", "Judge", "Validate"];
  
  const getPhaseStatus = (phase: string) => {
    if (currentPhase === "Idle" || currentPhase === "Failed") return "pending";
    if (currentPhase === "Done") return "completed";
    
    const currentIndex = phases.indexOf(currentPhase as any);
    const phaseIndex = phases.indexOf(phase);
    
    if (phaseIndex < currentIndex) return "completed";
    if (phaseIndex === currentIndex) return "active";
    return "pending";
  };

  return (
    <GlassCard className="p-6 mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center relative">
        <div className="hidden md:block absolute top-1/2 left-10 right-10 h-0.5 bg-gray-800 -z-10 transform -translate-y-1/2"></div>
        
        {phases.map((phase, idx) => {
          const status = getPhaseStatus(phase);
          
          let icon = "◯";
          let textColor = "text-gray-500";
          let glow = "";
          
          if (status === "completed") {
            icon = "✓";
            textColor = "text-green-500";
          } else if (status === "active") {
            icon = "●";
            textColor = "text-blue-500 animate-pulse";
            glow = "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]";
          }
          
          return (
            <div key={phase} className="flex flex-col items-center bg-[#0D1117] px-4 py-2">
              <div className={`text-2xl mb-2 ${textColor} ${glow}`}>
                {icon}
              </div>
              <span className={`font-mono text-sm ${status === "active" ? "text-blue-400 font-bold" : "text-gray-400"}`}>
                {phase}
              </span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
