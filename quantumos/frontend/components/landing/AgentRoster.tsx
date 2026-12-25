import React from "react";
import { GlassCard } from "../ui/GlassCard";

const AGENTS = [
  {
    name: "The Pragmatist",
    model: "openai/gpt-oss-120b",
    description: "Ship the simplest working solution. No over-engineering. Minimal imports.",
    traits: ["Speed", "Simplicity", "Minimal"],
    color: "#3B82F6", // Blue
  },
  {
    name: "The Architect",
    model: "qwen/qwen3.8-27b",
    description: "Build for scale. Clean abstractions, separation of concerns, production patterns.",
    traits: ["Scale", "Patterns", "Structure"],
    color: "#A855F7", // Purple
  },
  {
    name: "The Speed Demon",
    model: "openai/gpt-oss-20b",
    description: "Fewest lines possible. Brute force if needed. Just make it work fast.",
    traits: ["Fast", "Terse", "Direct"],
    color: "#10B981", // Green
  },
  {
    name: "The Purist",
    model: "openai/gpt-oss-120b",
    description: "Follow best practices strictly. PEP8, type hints, docstrings, no shortcuts.",
    traits: ["Standards", "Types", "Docs"],
    color: "#F59E0B", // Amber
  },
  {
    name: "The Veteran",
    model: "openai/gpt-oss-120b",
    description: "Write it like a senior engineer at a top company. Defensive code, edge cases covered.",
    traits: ["Reliability", "Edge Cases", "Defense"],
    color: "#06B6D4", // Cyan
  },
  {
    name: "The Reasoner",
    model: "qwen/qwen3.8-27b",
    description: "Reason about the problem step by step before writing any code. Then implement.",
    traits: ["Logic", "Analysis", "Depth"],
    color: "#8B5CF6", // Violet
  },
];

export function AgentRoster() {
  return (
    <section id="agents" className="py-24 px-4 bg-[#080B14]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Meet the Contenders</h2>
          <p className="text-xl text-gray-400">Six AI personas. Six different strategies. One task.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGENTS.map((agent) => (
            <GlassCard 
              key={agent.name} 
              className="p-6 flex flex-col h-full transform transition-transform hover:-translate-y-1"
              glowColor={agent.color}
            >
              <div className="mb-4">
                <span className="font-mono text-xs bg-white/5 px-2 py-1 rounded text-gray-400">{agent.model}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3">{agent.name}</h3>
              <p className="text-gray-400 flex-grow mb-6 leading-relaxed text-sm">
                {agent.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {agent.traits.map(trait => (
                  <span 
                    key={trait} 
                    className="text-xs font-mono px-2 py-1 rounded bg-[#111827] border border-white/10 text-gray-300"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
