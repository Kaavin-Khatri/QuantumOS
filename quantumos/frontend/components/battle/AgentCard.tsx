import React from "react";
import { GlassCard } from "../ui/GlassCard";
import { StatusBadge } from "../ui/StatusBadge";

interface AgentCardProps {
  name: string;
  model: string;
  color: string;
  status: "Waiting" | "Running" | "Done" | "Failed";
  filesCount?: number;
  rationale?: string;
  score?: number | string;
  isWinner?: boolean;
}

export function AgentCard({ 
  name, 
  model, 
  color, 
  status, 
  filesCount, 
  rationale, 
  score,
  isWinner 
}: AgentCardProps) {
  return (
    <GlassCard 
      className={`p-6 flex flex-col h-full transform transition-all duration-300 hover:scale-[1.02] ${isWinner ? 'winner-glow border-winnerGold bg-winnerGold/5' : 'hover:bg-white/[0.02]'}`}
      glowColor={isWinner ? '#F59E0B' : color}
    >
      {isWinner && (
        <div className="absolute top-0 right-0 bg-gradient-to-l from-winnerGold to-amber-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-[0_4px_15px_rgba(245,158,11,0.5)] z-10 animate-pulse-slow">
          👑 WINNER
        </div>
      )}
      
      <div className="flex justify-between items-start mb-3 relative z-10">
        <div>
          <h4 className="font-bold text-xl text-white tracking-wide group-hover:text-blue-200 transition-colors">{name}</h4>
          <span className="font-mono text-xs text-blue-400/80">{model}</span>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-auto pt-5 flex-grow flex flex-col justify-end relative z-10">
        {filesCount !== undefined && status === "Done" && (
          <div className="text-xs text-gray-300 mb-3 bg-blue-500/10 w-fit px-3 py-1 rounded-full border border-blue-500/20">
            <span className="text-blue-400 font-mono font-bold mr-1">{filesCount}</span> files generated
          </div>
        )}
        
        {rationale && (
          <p className="text-sm text-gray-400/90 line-clamp-3 italic mb-4 font-light leading-relaxed group-hover:text-gray-300 transition-colors" title={rationale}>
            "{rationale}"
          </p>
        )}

        {score !== undefined && (
          <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-auto group-hover:border-white/20 transition-colors">
            <span className="text-xs text-gray-400 uppercase tracking-widest font-mono font-bold">Score</span>
            <span className={`text-2xl font-black drop-shadow-lg ${isWinner ? 'text-winnerGold' : 'text-white'}`}>
              {score}
            </span>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
