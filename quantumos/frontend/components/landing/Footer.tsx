import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#080B14] py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between border-b border-white/5 pb-8 mb-8 gap-4">
        <div className="font-geist font-bold text-xl text-primary">
          QuantumOS
        </div>
        <div className="text-gray-400 font-medium text-sm">
          Built for AI Builders Hackathon
        </div>
        <div>
          <a href="https://github.com/Kaavin-Khatri/QuantumOS" className="text-gray-400 hover:text-white transition-colors text-sm">
            GitHub
          </a>
        </div>
      </div>
      
      <div className="text-center font-mono text-xs text-gray-600">
        Powered by Groq · 6 agents · Open source
      </div>
    </footer>
  );
}
