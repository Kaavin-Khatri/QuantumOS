import React from "react";
import { GlassCard } from "../ui/GlassCard";

interface JudgePanelProps {
  judgment: any;
}

export function JudgePanel({ judgment }: JudgePanelProps) {
  if (!judgment) return null;

  const sortedScores = Object.entries(judgment.scores || {})
    .map(([agent, scores]: [string, any]) => ({ agent, ...scores }))
    .sort((a, b) => b.total - a.total);

  return (
    <GlassCard className="p-6 mb-8">
      <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
        <h3 className="text-xl font-bold font-mono">JUDGE SCOREBOARD</h3>
        <div className="bg-winnerGold/20 border border-winnerGold text-winnerGold px-4 py-1 rounded-full font-bold text-sm">
          Winner: {judgment.winner} 👑
        </div>
      </div>

      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-400 uppercase bg-[#111827]">
            <tr>
              <th className="px-4 py-3 rounded-tl-lg">Agent</th>
              <th className="px-4 py-3">Correct</th>
              <th className="px-4 py-3">Maint</th>
              <th className="px-4 py-3">Simple</th>
              <th className="px-4 py-3">Test</th>
              <th className="px-4 py-3 rounded-tr-lg">Total</th>
            </tr>
          </thead>
          <tbody>
            {sortedScores.map((row: any, idx: number) => {
              const isWinner = row.agent === judgment.winner;
              return (
                <tr 
                  key={row.agent} 
                  className={`border-b border-white/5 ${isWinner ? 'bg-winnerGold/10' : 'hover:bg-white/5'}`}
                >
                  <td className="px-4 py-3 font-semibold flex items-center gap-2">
                    {row.agent}
                    {isWinner && <span className="text-winnerGold">👑</span>}
                    {row.agent === judgment.runner_up && <span>🥈</span>}
                  </td>
                  <td className="px-4 py-3 font-mono">{row.correctness}</td>
                  <td className="px-4 py-3 font-mono">{row.maintainability}</td>
                  <td className="px-4 py-3 font-mono">{row.simplicity}</td>
                  <td className="px-4 py-3 font-mono">{row.testability}</td>
                  <td className={`px-4 py-3 font-bold font-mono ${isWinner ? 'text-winnerGold' : ''}`}>
                    {row.total}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="bg-[#111827] rounded-lg p-4 mb-4 border border-white/5">
        <h4 className="text-xs font-mono text-gray-500 uppercase mb-2">Judge Reasoning</h4>
        <p className="text-gray-300 text-sm leading-relaxed">
          {judgment.reasoning}
        </p>
      </div>

      {judgment.eliminated && judgment.eliminated.length > 0 && (
        <div className="mt-4">
          <h4 className="text-xs font-mono text-gray-500 uppercase mb-2">Eliminated</h4>
          <ul className="space-y-2">
            {judgment.eliminated.map((elim: any, idx: number) => (
              <li key={idx} className="text-sm bg-red-500/10 border border-red-500/20 text-red-200 px-3 py-2 rounded flex justify-between">
                <span className="font-semibold">{elim.agent}</span>
                <span className="text-red-400 text-right text-xs max-w-[70%] line-clamp-1" title={elim.reason}>
                  {elim.reason}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </GlassCard>
  );
}
