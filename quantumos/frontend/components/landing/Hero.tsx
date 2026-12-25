import React from "react";
import Link from "next/link";
import { GradientText } from "../ui/GradientText";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 text-center gradient-mesh overflow-hidden">
      <div className="z-10 max-w-4xl mx-auto flex flex-col items-center">
        <span className="font-mono text-sm text-primary mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>⚡ Powered by Groq · 6 Models · 1 Winner</span>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <GradientText>6 AI Models Battle.</GradientText>
          <br />
          <span className="text-white">The Best Code Wins.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          QuantumOS sends your coding task to 6 specialized AI agents simultaneously. 
          They compete. A Judge scores every solution. You get the winning implementation.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Link href="/battle" className="relative group bg-gradient-to-r from-[#3B82F6] to-[#2203EE] text-white px-10 py-4 rounded-xl font-bold transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] text-lg overflow-hidden">
            <div className="absolute inset-0 w-full h-full bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700 ease-out z-0"></div>
            <span className="relative z-10">⚡ Start the Battle &rarr;</span>
          </Link>
          <Link href="/battle?demo=true" className="border border-[#3B82F6]/30 text-[#3B82F6] px-10 py-4 rounded-xl font-bold hover:bg-[#3B82F6]/10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] text-lg">
            Watch Demo
          </Link>
        </div>
        
        <p className="font-mono text-xs text-gray-400 mb-16 tracking-wider">
          NO SIGNUP NEEDED · POWERED BY GROQ · OPEN SOURCE
        </p>

        {/* Animated Preview */}
        <div className="glass-card w-full max-w-2xl p-6 text-left shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10 relative mt-4 animate-float">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 z-0 pointer-events-none"></div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4 relative z-10">
            <h3 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">⚡ Live Battle &mdash; JWT Auth to FastAPI</h3>
          </div>
          
          <div className="space-y-3 font-mono text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-300"><span className="text-green-500 mr-2">●</span> The Pragmatist</span>
              <span className="text-gray-500">gpt-oss-120b</span>
              <span className="text-green-500">Done</span>
              <span className="font-bold text-white">8.2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300"><span className="text-blue-500 animate-pulse mr-2">●</span> The Architect</span>
              <span className="text-gray-500">qwen3.8-27b</span>
              <span className="text-blue-400">Running</span>
              <span className="text-gray-600">&mdash;</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300"><span className="text-green-500 mr-2">●</span> The Speed Demon</span>
              <span className="text-gray-500">gpt-oss-20b</span>
              <span className="text-green-500">Done</span>
              <span className="font-bold text-white">7.1</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300"><span className="text-blue-500 animate-pulse mr-2">●</span> The Purist</span>
              <span className="text-gray-500">gpt-oss-120b</span>
              <span className="text-blue-400">Running</span>
              <span className="text-gray-600">&mdash;</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300"><span className="text-green-500 mr-2">●</span> The Veteran</span>
              <span className="text-gray-500">gpt-oss-120b</span>
              <span className="text-green-500">Done</span>
              <span className="font-bold text-winnerGold">9.4</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300"><span className="text-blue-500 animate-pulse mr-2">●</span> The Reasoner</span>
              <span className="text-gray-500">qwen3.8-27b</span>
              <span className="text-blue-400">Running</span>
              <span className="text-gray-600">&mdash;</span>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-white/10 text-center text-gray-400 text-xs tracking-widest uppercase">
            &mdash;&mdash;&mdash;&mdash; Judge analyzing... &mdash;&mdash;&mdash;&mdash;
          </div>
        </div>
      </div>
    </section>
  );
}
