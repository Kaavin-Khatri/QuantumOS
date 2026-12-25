"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { TaskInput } from "@/components/battle/TaskInput";
import { BattleTimeline } from "@/components/battle/BattleTimeline";
import { BattleGrid } from "@/components/battle/BattleGrid";
import { JudgePanel } from "@/components/battle/JudgePanel";
import { DiffViewer } from "@/components/battle/DiffViewer";
import { ValidationBadge } from "@/components/battle/ValidationBadge";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export default function BattlePage() {
  return (
    <Suspense>
      <BattleArena />
    </Suspense>
  );
}

function BattleArena() {
  const searchParams = useSearchParams();
  const [phase, setPhase] = useState<"Idle" | "Plan" | "Battle" | "Judge" | "Validate" | "Done">("Idle");
  const [statusText, setStatusText] = useState("");
  const [plan, setPlan] = useState<any>(null);
  const [implementations, setImplementations] = useState<any[]>([]);
  const [judgment, setJudgment] = useState<any>(null);
  const [validation, setValidation] = useState<any>(null);

  useEffect(() => {
    if (searchParams.get("demo") === "true") {
      handleDemoTask();
    }
  }, [searchParams]);

  const handleRunBattle = async (task: string) => {
    setPhase("Plan");
    setStatusText("Planning approach...");
    setPlan(null);
    setImplementations([]);
    setJudgment(null);
    setValidation(null);

    try {
      const res = await fetch(`${API}/api/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task }),
      });
      
      if (!res.ok) throw new Error("Failed to run battle");
      
      const data = await res.json();
      
      setPhase("Done");
      setStatusText("Battle complete!");
      setPlan(data.plan);
      setImplementations(data.implementations);
      setJudgment(data.judgment);
      setValidation(data.validation);
      
    } catch (e) {
      console.error(e);
      setPhase("Done");
      setStatusText("Error running battle. Ensure backend is running.");
    }
  };

  const handleDemoTask = async () => {
    setPhase("Plan");
    setStatusText("Loading seeded demo...");
    
    setTimeout(() => {
      setPhase("Done");
      setStatusText("Sample battle, no AI calls");
      
      setPlan({ subtasks: [{ title: "Setup JWT", files: ["auth.py", "main.py"] }] });
      
      const demoImpl = [
        { agent: "The Pragmatist", files: [], rationale: "Simple implementation" },
        { agent: "The Architect", files: [], rationale: "Clean abstractions" },
        { agent: "The Speed Demon", files: [], rationale: "Fast and dirty" },
        { agent: "The Purist", files: [], rationale: "Strict typing" },
        { 
          agent: "The Veteran", 
          files: [
            { path: "auth.py", content: "def create_token():\n    return 'token'" },
            { path: "main.py", content: "from auth import create_token\nprint(create_token())" }
          ], 
          rationale: "Defensive code with env vars" 
        },
        { agent: "The Reasoner", files: [], rationale: "Step-by-step logic" }
      ];
      setImplementations(demoImpl);
      
      setJudgment({
        scores: {
          "The Pragmatist": { correctness: 8, maintainability: 6, simplicity: 9, testability: 6, total: 29 },
          "The Architect": { correctness: 8, maintainability: 9, simplicity: 7, testability: 8, total: 32 },
          "The Speed Demon": { correctness: 7, maintainability: 5, simplicity: 9, testability: 5, total: 26 },
          "The Purist": { correctness: 9, maintainability: 8, simplicity: 7, testability: 9, total: 33 },
          "The Veteran": { correctness: 9, maintainability: 8, simplicity: 8, testability: 9, total: 34 },
          "The Reasoner": { correctness: 8, maintainability: 7, simplicity: 7, testability: 8, total: 30 }
        },
        winner: "The Veteran",
        runner_up: "The Purist",
        reasoning: "The Veteran produced the most complete implementation with proper error handling and env-based secret management.",
        eliminated: [{ agent: "The Speed Demon", reason: "Missing token expiry handling, unsafe secret." }]
      });
      
      setValidation({
        status: "PASS",
        checked_files: ["auth.py", "main.py"],
        notes: ["AST parse successful"]
      });
      
    }, 800); // Small delay to feel realistic
  };

  const winningImpl = implementations.find(i => judgment && i.agent === judgment.winner);

  return (
    <main className="min-h-screen bg-[#080B14] pt-24 pb-20 px-4">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>
      
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-geist mb-2">⚡ Battle Arena</h1>
          <p className="text-gray-400">Submit a task. Six agents compete.</p>
        </div>
        
        <TaskInput 
          onRun={handleRunBattle} 
          onDemo={handleDemoTask} 
          status={phase === "Done" ? "Done" : phase === "Idle" ? "Waiting" : "Running"}
          statusText={statusText}
        />
        
        <BattleTimeline currentPhase={phase} />
        
        <BattleGrid 
          implementations={implementations} 
          judgment={judgment}
          phase={phase}
        />
        
        {judgment && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="flex flex-col">
              <JudgePanel judgment={judgment} />
              <ValidationBadge validation={validation} />
            </div>
            
            <div>
              <h3 className="text-xl font-bold font-mono mb-4">WINNING PATCH</h3>
              {winningImpl && winningImpl.files && winningImpl.files.length > 0 ? (
                <DiffViewer files={winningImpl.files} />
              ) : (
                <div className="bg-[#0A0D14] border border-white/10 rounded-xl p-8 text-center text-gray-500 font-mono text-sm">
                  No files generated by the winning agent.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
