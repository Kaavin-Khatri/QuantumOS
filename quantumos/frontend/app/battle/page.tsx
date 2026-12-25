"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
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
  const [phase, setPhase] = useState<"Idle" | "Plan" | "Battle" | "Judge" | "Validate" | "Done" | "Failed">("Idle");
  const [statusText, setStatusText] = useState("");
  const socket = useRef<WebSocket | null>(null);
  const [implementations, setImplementations] = useState<any[]>([]);
  const [judgment, setJudgment] = useState<any>(null);
  const [validation, setValidation] = useState<any>(null);

  useEffect(() => () => socket.current?.close(), []);

  useEffect(() => {
    if (searchParams.get("demo") === "true") {
      handleDemoTask();
    }
  }, [searchParams]);

  const handleRunBattle = (task: string) => {
    let finished = 0;
    setPhase("Plan");
    setStatusText("Planning approach...");
    setImplementations([]);
    setJudgment(null);
    setValidation(null);

    socket.current?.close();
    const ws = new WebSocket(`${API.replace(/^http/, "ws")}/api/ws/battle`);
    socket.current = ws;
    let ended = false;
    const fail = (text: string) => {
      if (ended || socket.current !== ws) return;
      ended = true;
      setPhase("Failed");
      setStatusText(text);
    };

    ws.onopen = () => ws.send(JSON.stringify({ task }));
    ws.onerror = () => fail("Cannot reach the API. Is it running?");
    ws.onclose = () => fail("The connection closed before the battle finished.");
    ws.onmessage = (message) => {
      if (socket.current !== ws) return;
      const { type, data } = JSON.parse(message.data);
      if (type === "plan") {
        setPhase("Battle");
        setStatusText("Six agents are writing...");
      } else if (type === "implementation") {
        setImplementations((all) => [...all, data]);
        setStatusText(`${data.agent} ${data.error ? "failed" : "finished"}`);
        if (++finished === 6) setPhase("Judge");
      } else if (type === "judgment") {
        setJudgment(data);
        setPhase("Validate");
        setStatusText("Checking the winner...");
      } else if (type === "validation") {
        setValidation(data);
      } else if (type === "done") {
        ended = true;
        setPhase("Done");
        setStatusText("Battle complete!");
      } else if (type === "error") {
        fail(data);
      }
    };
  };

  const handleDemoTask = async () => {
    socket.current?.close();
    socket.current = null;
    setPhase("Plan");
    setStatusText("Loading seeded demo...");
    
    setTimeout(() => {
      setPhase("Done");
      setStatusText("Sample battle, no AI calls");
      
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
          <p className="text-gray-400">Submit a task. Watch six agents compete.</p>
        </div>
        
        <TaskInput 
          onRun={handleRunBattle} 
          onDemo={handleDemoTask} 
          status={phase === "Done" || phase === "Failed" ? phase : phase === "Idle" ? "Waiting" : "Running"}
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
