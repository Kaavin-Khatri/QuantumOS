import React from "react";
import { GlassCard } from "../ui/GlassCard";

const FEATURES = [
  {
    icon: "⚡",
    title: "Parallel Execution",
    description: "All six agents write their answers at the same time.",
  },
  {
    icon: "🧠",
    title: "Judge-Based Score",
    description: "Every solution is scored on 4 axes: correctness, maintainability, simplicity, testability.",
  },
  {
    icon: "🔍",
    title: "The Winning Code",
    description: "Read the winning answer file by file, straight in the browser.",
  },
  {
    icon: "🤖",
    title: "Groq-Powered",
    description: "Six agents run on three open models through the Groq API.",
  },
  {
    icon: "✅",
    title: "Auto Validation",
    description: "The winner's Python files are checked for syntax errors.",
  },
  {
    icon: "📋",
    title: "Full Reasoning",
    description: "See exactly why each agent lost and what made the winner stand out.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-24 px-4 bg-bgSurface relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 tracking-tight">Built Different</h2>
          <p className="text-xl text-gray-400 font-medium">Not a chatbot. Not a copilot. A competitive AI engineering system.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <GlassCard key={feature.title} className="p-8 group hover:-translate-y-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="text-4xl mb-6 bg-white/5 w-16 h-16 flex items-center justify-center rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors duration-300 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{feature.title}</h3>
              <p className="text-gray-400 text-[15px] leading-relaxed font-medium">{feature.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
