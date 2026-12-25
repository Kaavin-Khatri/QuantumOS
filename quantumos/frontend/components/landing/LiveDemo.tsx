import React from "react";
import Link from "next/link";
import { GlassCard } from "../ui/GlassCard";

export function LiveDemo() {
  return (
    <section className="py-24 px-4 bg-[#080B14]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">See It In Action</h2>
        <p className="text-xl text-gray-400 mb-12">A sample battle. JWT authentication added to a FastAPI app.</p>
        
        <GlassCard className="text-left shadow-blue-500/10 shadow-2xl mb-12 overflow-hidden">
          {/* Top Bar */}
          <div className="bg-[#111827] px-6 py-4 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="font-mono text-sm text-gray-400 truncate max-w-[50%]">
              Task: Add JWT authentication to a FastAPI app
            </div>
            <div className="font-mono text-sm text-green-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Done ✓
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row">
            {/* Left: Scoreboard */}
            <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-white/10 p-6 bg-[#0D1117]">
              <h4 className="font-semibold text-gray-200 mb-4 font-mono text-sm uppercase tracking-wider">Judge Scoreboard</h4>
              
              <div className="space-y-3">
                <div className="winner-glow border border-winnerGold/50 bg-winnerGold/10 p-3 rounded-lg flex justify-between items-center relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-winnerGold"></div>
                  <div>
                    <div className="font-bold text-white text-sm">The Veteran <span className="text-winnerGold">👑</span></div>
                    <div className="text-xs text-gray-400">Total: 34/40</div>
                  </div>
                  <div className="text-xl font-bold text-winnerGold">1st</div>
                </div>
                
                <div className="bg-white/5 p-3 rounded-lg flex justify-between items-center border border-white/5">
                  <div>
                    <div className="font-semibold text-gray-300 text-sm">The Purist 🥈</div>
                    <div className="text-xs text-gray-500">Total: 33/40</div>
                  </div>
                  <div className="text-gray-400 font-mono text-sm">2nd</div>
                </div>

                <div className="bg-white/5 p-3 rounded-lg flex justify-between items-center border border-white/5">
                  <div>
                    <div className="font-semibold text-gray-300 text-sm">The Architect</div>
                    <div className="text-xs text-gray-500">Total: 32/40</div>
                  </div>
                  <div className="text-gray-400 font-mono text-sm">3rd</div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Validation</h4>
                <div className="inline-block px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded font-mono text-sm">
                  ✅ PASS: 2 files checked
                </div>
              </div>
            </div>
            
            {/* Right: Diff Viewer mock */}
            <div className="w-full lg:w-2/3 p-0 bg-[#0A0D14]">
              <div className="flex bg-[#111827] text-xs font-mono text-gray-400">
                <div className="px-4 py-2 border-r border-white/10 bg-[#0A0D14] text-blue-400 border-t-2 border-t-blue-500">main.py</div>
                <div className="px-4 py-2 border-r border-white/10 cursor-pointer hover:bg-white/5">auth.py</div>
              </div>
              <div className="p-6 overflow-x-auto text-sm font-mono leading-relaxed">
                <div className="text-gray-500 mb-2">@@ -15,4 +15,14 @@</div>
                <div className="text-gray-400"> from fastapi import FastAPI, Depends, HTTPException, status</div>
                <div className="text-red-400 bg-red-500/10">-app = FastAPI()</div>
                <div className="text-green-400 bg-green-500/10">+from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm</div>
                <div className="text-green-400 bg-green-500/10">+from auth import create_access_token, verify_token</div>
                <div className="text-green-400 bg-green-500/10">+</div>
                <div className="text-green-400 bg-green-500/10">+app = FastAPI(title="Secure API")</div>
                <div className="text-green-400 bg-green-500/10">+oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")</div>
                <div className="text-gray-400"> </div>
                <div className="text-gray-400"> @app.get("/")</div>
                <div className="text-gray-400"> def read_root():</div>
                <div className="text-gray-400">     return {"{"}&quot;message&quot;: &quot;Hello World&quot;{"}"}</div>
                <div className="text-green-400 bg-green-500/10">+</div>
                <div className="text-green-400 bg-green-500/10">+@app.get("/users/me")</div>
                <div className="text-green-400 bg-green-500/10">+def read_users_me(token: str = Depends(oauth2_scheme)):</div>
                <div className="text-green-400 bg-green-500/10">+    user = verify_token(token)</div>
                <div className="text-green-400 bg-green-500/10">+    return user</div>
              </div>
            </div>
          </div>
        </GlassCard>
        
        <Link href="/battle?demo=true" className="inline-block border border-white/10 text-gray-300 px-8 py-3 rounded-lg hover:border-white/30 hover:bg-white/5 transition-all font-semibold">
          View Full Demo
        </Link>
      </div>
    </section>
  );
}
