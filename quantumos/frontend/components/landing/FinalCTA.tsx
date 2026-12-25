import React from "react";
import Link from "next/link";
import { GradientText } from "../ui/GradientText";

export function FinalCTA() {
  return (
    <section className="py-24 px-4 text-center border-y border-blue-500/15" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(168,85,247,0.08) 100%)" }}>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <GradientText>Ready to Run Your First Battle?</GradientText>
        </h2>
        
        <p className="text-xl text-gray-300 mb-10">
          Submit a task. Watch 6 AI models compete.<br/>
          Get the best implementation in seconds.
        </p>
        
        <Link href="/battle" className="inline-block bg-gradient-to-r from-[#3B82F6] to-[#2203EE] text-white px-10 py-5 rounded-xl font-bold hover:opacity-90 transition-all text-xl shadow-lg shadow-blue-500/20 mb-6">
          ⚡ Launch Battle Arena &rarr;
        </Link>
        
        <p className="font-mono text-sm text-gray-500">
          No setup required · Groq API · 6 models ready
        </p>
      </div>
    </section>
  );
}
