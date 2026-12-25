import React from "react";
import { GlassCard } from "../ui/GlassCard";
import { GradientText } from "../ui/GradientText";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Submit Your Task",
      description: "Describe your coding task in plain English. QuantumOS plans the approach automatically.",
      icon: "⌨️",
    },
    {
      number: "02",
      title: "Six Agents Compete",
      description: "Six AI agents write full answers in parallel, each with its own strategy.",
      icon: "⚡",
    },
    {
      number: "03",
      title: "Get the Winning Code",
      description: "The Judge scores every solution on correctness, maintainability, simplicity and testability. You get the best answer, with the reasons.",
      icon: "👑",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 bg-bgSurface relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How the Battle Works</h2>
          <p className="text-xl text-gray-400">One task. Six agents. One winner. Production-ready output.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 relative">
          {/* Connecting arrow line for desktop */}
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-blue-500/40 z-0"></div>

          {steps.map((step, idx) => (
            <div key={step.number} className="flex-1 relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#080B14]/80 backdrop-blur-md border border-blue-500/20 flex items-center justify-center text-lg mb-6 mx-auto lg:mx-0">
                {step.icon}
              </div>
              <GlassCard className="p-8 h-full">
                <div className="text-3xl font-bold mb-4 font-mono">
                  <GradientText>{step.number}</GradientText>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
