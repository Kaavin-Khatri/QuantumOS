import React from "react";
import { GlassCard } from "../ui/GlassCard";

interface ValidationBadgeProps {
  validation: any;
}

export function ValidationBadge({ validation }: ValidationBadgeProps) {
  if (!validation) return null;

  const isPass = validation.status === "PASS";

  return (
    <GlassCard 
      className={`p-6 mb-8 border-l-4 ${isPass ? 'border-l-green-500' : 'border-l-red-500'}`}
      glowColor={isPass ? '#10B981' : '#EF4444'}
    >
      <div className="flex items-start gap-4">
        <div className={`text-3xl ${isPass ? 'text-green-500' : 'text-red-500'}`}>
          {isPass ? '✅' : '❌'}
        </div>
        
        <div className="flex-1">
          <h3 className={`text-xl font-bold font-mono mb-2 ${isPass ? 'text-green-500' : 'text-red-500'}`}>
            {validation.status}
          </h3>
          
          {validation.checked_files && validation.checked_files.length > 0 && (
            <div className="text-sm text-gray-400 mb-2">
              <span className="font-mono">{validation.checked_files.length}</span> files checked for syntax.
            </div>
          )}

          {validation.notes && validation.notes.length > 0 && (
            <ul className="space-y-1 mt-3 bg-[#080B14]/50 p-3 rounded border border-white/5 font-mono text-xs">
              {validation.notes.map((note: string, idx: number) => (
                <li key={idx} className={isPass ? 'text-gray-300' : 'text-red-400'}>
                  {note}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
