import React from "react";
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-[72px] bg-[#080B14]/40 backdrop-blur-2xl border-b border-white/[0.04] z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-500">
      <div className="flex items-center">
        <Link href="/" className="font-geist font-bold text-xl text-white tracking-tight hover:text-gray-300 transition-colors">
          QuantumOS
        </Link>
      </div>
      
      <div className="hidden md:flex items-center gap-10 text-[13px] font-semibold text-gray-400 tracking-wide">
        <a href="/#how-it-works" className="hover:text-white transition-colors">How It Works</a>
        <a href="/#agents" className="hover:text-white transition-colors">Agents</a>
        <a href="/#features" className="hover:text-white transition-colors">Features</a>
      </div>
      
      <div>
        <Link href="/battle" className="bg-white/10 border border-white/10 backdrop-blur-md text-white px-5 py-2.5 rounded-full font-medium hover:bg-white/20 transition-all duration-300 text-sm shadow-sm">
          Start Battle
        </Link>
      </div>
    </nav>
  );
}
