import React, { useState } from "react";
import { GlassCard } from "../ui/GlassCard";
import { StatusBadge } from "../ui/StatusBadge";

interface TaskInputProps {
  onRun: (task: string) => void;
  onDemo: () => void;
  status: "Waiting" | "Running" | "Done" | "Failed";
  statusText?: string;
}

export function TaskInput({ onRun, onDemo, status, statusText }: TaskInputProps) {
  const [task, setTask] = useState("Add JWT authentication to a FastAPI app");

  return (
    <GlassCard className="p-6 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold font-geist">TASK INPUT PANEL</h3>
        <StatusBadge 
          status={status} 
          className={status === "Running" ? "animate-pulse" : ""} 
        />
        {statusText && <span className="text-sm font-mono ml-2 text-blue-400">{statusText}</span>}
      </div>
      
      <textarea
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="w-full h-32 bg-[#080B14] border border-blue-500/20 rounded-xl p-4 text-gray-200 font-mono text-sm focus:outline-none focus:border-blue-500/50 resize-none mb-4"
        placeholder="Describe your coding task..."
        disabled={status === "Running"}
      />
      
      <div className="flex gap-4">
        <button 
          onClick={() => onRun(task)}
          disabled={status === "Running"}
          className="relative overflow-hidden group bg-gradient-to-r from-[#3B82F6] to-[#2203EE] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
        >
          <div className="absolute inset-0 w-full h-full bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out z-0"></div>
          <span className="relative z-10 flex items-center gap-2">⚡ Run Battle</span>
        </button>
        <button 
          onClick={onDemo}
          disabled={status === "Running"}
          className="border border-[#3B82F6]/50 text-[#3B82F6] px-8 py-3 rounded-xl font-semibold hover:bg-[#3B82F6]/15 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] disabled:opacity-50"
        >
          Use Demo Task
        </button>
      </div>
    </GlassCard>
  );
}
