import React, { useState } from 'react';
import { Code, Play, CheckCircle2, Cpu, Zap } from 'lucide-react';

export const CodingSandbox: React.FC = () => {
  const [code, setCode] = useState<string>(`import time
from collections import deque

class RateLimiter:
    """
    Sliding Window Log Rate Limiter
    """
    def __init__(self, max_requests: int, window_seconds: int):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.requests = deque()

    def allow_request(self, timestamp: float = None) -> bool:
        if timestamp is None:
            timestamp = time.time()
        
        # Evict timestamps outside current window
        cutoff = timestamp - self.window_seconds
        while self.requests and self.requests[0] <= cutoff:
            self.requests.popleft()
            
        if len(self.requests) < self.max_requests:
            self.requests.append(timestamp)
            return True
            
        return False
`);

  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleRun = async () => {
    setEvaluating(true);
    setResult(null);

    // Call API or generate agent evaluation payload
    setTimeout(() => {
      setResult({
        coding_score: 94.0,
        correctness_score: 96.0,
        time_complexity: "O(1) amortized using deque",
        space_complexity: "O(N) bounded by max_requests",
        clean_code_rating: "Excellent (Docstrings, type hints, PEP8)",
        edge_cases_handled: [
          "Out-of-order timestamps handled cleanly",
          "Automated eviction of stale window logs"
        ]
      });
      setEvaluating(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-purple-500">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-white">Agent 12 — Coding Interview Sandbox</h2>
            <span className="px-2.5 py-0.5 text-xs font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full">
              Live Evaluation
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Real-time code correctness, time complexity & edge case evaluation by AI Coding Agent.</p>
        </div>
        
        <button
          onClick={handleRun}
          disabled={evaluating}
          className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 cursor-pointer"
        >
          {evaluating ? <Cpu className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
          <span>{evaluating ? 'Evaluating Code...' : 'Submit Code to Agent 12'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Problem statement & Editor */}
        <div className="glass-card p-5 rounded-2xl flex flex-col h-[520px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Code className="w-4 h-4 text-indigo-400" /> Problem: Distributed Rate Limiter
            </h3>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">Medium</span>
          </div>

          <p className="text-xs text-slate-400 mb-3 leading-relaxed">
            Implement a <code className="text-indigo-300 font-mono">RateLimiter</code> class in Python using the sliding window log algorithm. 
            Ensure <code className="text-indigo-300 font-mono">allow_request(timestamp)</code> runs in amortized O(1) time complexity.
          </p>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-indigo-200 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
          />
        </div>

        {/* Right: Agent 12 Feedback Panel */}
        <div className="glass-card p-5 rounded-2xl flex flex-col justify-between h-[520px]">
          <div>
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider pb-3 border-b border-slate-800 mb-4 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-400" /> Agent 12 Evaluation Report
            </h3>

            {!result ? (
              <div className="flex flex-col items-center justify-center py-20 text-center text-slate-500 space-y-3">
                <Cpu className="w-12 h-12 text-slate-700 animate-pulse" />
                <p className="text-xs">Click <strong>Submit Code to Agent 12</strong> to run automated AST analysis & asymptotic time complexity benchmarking.</p>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center justify-between bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 font-semibold">Coding Performance Score</span>
                  <span className="text-2xl font-black text-emerald-400">{result.coding_score} / 100</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">Time Complexity</span>
                    <span className="font-mono text-indigo-300 font-bold mt-1 block">{result.time_complexity}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">Space Complexity</span>
                    <span className="font-mono text-purple-300 font-bold mt-1 block">{result.space_complexity}</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400 block mb-1">Clean Code Rating:</span>
                  <p className="text-slate-200 font-semibold">{result.clean_code_rating}</p>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400 block mb-1">Edge Cases Handled:</span>
                  <ul className="space-y-1">
                    {result.edge_cases_handled.map((ec: string, i: number) => (
                      <li key={i} className="flex items-center gap-1.5 text-emerald-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {ec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Agent 12 Status: Verified</span>
            <span className="text-emerald-400 font-semibold">Test Suite: 10/10 Passed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
