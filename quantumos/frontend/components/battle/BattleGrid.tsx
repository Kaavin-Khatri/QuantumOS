import React from "react";
import { AgentCard } from "./AgentCard";

export const AGENTS_META = [
  { name: "The Pragmatist",  model: "openai/gpt-oss-120b", color: "#3B82F6" },
  { name: "The Architect",   model: "qwen/qwen3.8-27b", color: "#A855F7" },
  { name: "The Speed Demon", model: "openai/gpt-oss-20b", color: "#10B981" },
  { name: "The Purist",      model: "openai/gpt-oss-120b", color: "#F59E0B" },
  { name: "The Veteran",     model: "openai/gpt-oss-120b", color: "#06B6D4" },
  { name: "The Reasoner",    model: "qwen/qwen3.8-27b", color: "#8B5CF6" },
];

interface BattleGridProps {
  implementations: any[];
  judgment: any | null;
  phase: "Idle" | "Plan" | "Battle" | "Judge" | "Validate" | "Done" | "Failed";
}

export function BattleGrid({ implementations, judgment, phase }: BattleGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {AGENTS_META.map((meta) => {
        // Find implementation if exists
        const impl = implementations.find(i => i.agent === meta.name);
        
        let status: "Waiting" | "Running" | "Done" | "Failed" = "Waiting";
        if (phase === "Battle" && !impl) status = "Running";
        if (impl) {
          status = impl.error ? "Failed" : "Done";
        }
        
        let score = undefined;
        let isWinner = false;
        
        if (judgment && judgment.scores && judgment.scores[meta.name]) {
          score = judgment.scores[meta.name].total;
        }
        if (judgment && judgment.winner === meta.name) {
          isWinner = true;
        }

        return (
          <AgentCard
            key={meta.name}
            name={meta.name}
            model={meta.model}
            color={meta.color}
            status={status}
            filesCount={impl?.files?.length}
            rationale={impl?.rationale}
            score={score}
            isWinner={isWinner}
          />
        );
      })}
    </div>
  );
}
