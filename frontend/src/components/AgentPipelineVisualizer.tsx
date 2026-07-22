import React, { useState } from 'react';
import { Cpu, CheckCircle, AlertTriangle, Clock, ArrowRight, Code, ShieldCheck, UserCheck, Bot, FileText } from 'lucide-react';

interface AgentRun {
  agent_number: number;
  agent_name: string;
  status: string;
  log_thought: string;
  output_data: any;
}

interface AgentPipelineVisualizerProps {
  appDetails: any;
}

const ALL_20_AGENTS = [
  { num: 1, name: "Job Understanding", category: "recruitment" },
  { num: 2, name: "Job Posting", category: "recruitment" },
  { num: 3, name: "Resume Collection", category: "recruitment" },
  { num: 4, name: "Resume Parsing", category: "recruitment" },
  { num: 5, name: "ATS Matching", category: "recruitment" },
  { num: 6, name: "Sub-domain Expert", category: "screening" },
  { num: 7, name: "Experience Validation", category: "screening" },
  { num: 8, name: "Project Verification", category: "screening" },
  { num: 9, name: "Ranking Agent", category: "recruitment" },
  { num: 10, name: "Interview Scheduler", category: "interview" },
  { num: 11, name: "Interview AI", category: "interview" },
  { num: 12, name: "Coding Interview", category: "interview" },
  { num: 13, name: "Behavioral Agent", category: "interview" },
  { num: 14, name: "Decision Agent", category: "interview" },
  { num: 15, name: "Offer Agent", category: "hr" },
  { num: 16, name: "KYC Agent", category: "compliance" },
  { num: 17, name: "Background Verification", category: "compliance" },
  { num: 18, name: "Onboarding Agent", category: "hr" },
  { num: 19, name: "Access Management", category: "access" },
  { num: 20, name: "Employee AI Buddy", category: "hr" }
];

export const AgentPipelineVisualizer: React.FC<AgentPipelineVisualizerProps> = ({ appDetails }) => {
  const [selectedAgentNum, setSelectedAgentNum] = useState<number>(6);

  const agentRuns: AgentRun[] = appDetails?.agent_runs || [];
  const candidateName = appDetails?.application?.candidate?.full_name || "Candidate";
  const jobTitle = appDetails?.application?.job?.title || "Python Developer";
  const subdomainPassed = appDetails?.application?.subdomain_passed ?? true;
  const detectedSubdomain = appDetails?.application?.detected_subdomain || "Backend API Developer";

  const selectedRun = agentRuns.find(r => r.agent_number === selectedAgentNum) || {
    agent_number: selectedAgentNum,
    agent_name: ALL_20_AGENTS.find(a => a.num === selectedAgentNum)?.name || "",
    status: "pending",
    log_thought: "Agent initialized and waiting in graph queue.",
    output_data: {}
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-l-indigo-500">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-extrabold text-white">20-Agent Graph Execution Trace</h2>
            <span className={`px-3 py-1 text-xs font-extrabold rounded-full ${
              subdomainPassed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {subdomainPassed ? 'Domain Verified ✔' : 'Domain Mismatch ✖'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Candidate: <strong className="text-slate-200">{candidateName}</strong> | Applied Role: <strong className="text-indigo-400">{jobTitle}</strong> | Detected Domain: <strong className="text-purple-400">{detectedSubdomain}</strong>
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800">
            <span className="text-slate-400 block">ATS Score</span>
            <span className="text-base font-extrabold text-white">{appDetails?.application?.ats_score || 92}%</span>
          </div>
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800">
            <span className="text-slate-400 block">Ranking Score</span>
            <span className="text-base font-extrabold text-indigo-400">{appDetails?.application?.ranking_score || 96.4} / 100</span>
          </div>
          <div className="bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800">
            <span className="text-slate-400 block">AI Verdict</span>
            <span className={`text-base font-extrabold ${appDetails?.application?.decision_recommendation === 'REJECT' ? 'text-red-400' : 'text-emerald-400'}`}>
              {appDetails?.application?.decision_recommendation || 'HIRE'}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive 20-Agent Node Grid */}
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-indigo-400" /> Complete Multi-Agent Workflow Sequence (Click any agent to inspect outputs)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {ALL_20_AGENTS.map((agent) => {
            const run = agentRuns.find(r => r.agent_number === agent.num);
            const isExecuted = !!run;
            const isSelected = selectedAgentNum === agent.num;
            const isFailed = run && run.status === 'failed';
            const isSubdomainAgent = agent.num === 6;

            return (
              <button
                key={agent.num}
                onClick={() => setSelectedAgentNum(agent.num)}
                className={`p-3 rounded-xl text-left border transition-all relative group cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600/30 border-indigo-500 shadow-lg shadow-indigo-500/20'
                    : isExecuted
                    ? isFailed
                      ? 'bg-red-950/20 border-red-500/40 hover:border-red-500'
                      : 'bg-slate-900/60 border-slate-800 hover:border-indigo-500/50'
                    : 'bg-slate-950/40 border-slate-900 opacity-60 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-extrabold px-1.5 py-0.5 rounded ${
                    isSubdomainAgent ? 'bg-purple-500/30 text-purple-300 border border-purple-500/40' : 'bg-slate-800 text-slate-300'
                  }`}>
                    Agent {agent.num}
                  </span>
                  {isExecuted ? (
                    isFailed ? (
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    )
                  ) : (
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </div>

                <p className="text-xs font-bold text-slate-200 line-clamp-1 group-hover:text-indigo-300">
                  {agent.name}
                </p>

                {isSubdomainAgent && (
                  <span className="mt-1 block text-[10px] text-purple-400 font-semibold truncate">
                    ★ Domain Reasoning
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Agent Inspector Drawer */}
      <div className="glass-card p-6 rounded-2xl border-indigo-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-xs font-black bg-indigo-600 text-white rounded-lg">
                AGENT {selectedRun.agent_number}
              </span>
              <h3 className="text-lg font-extrabold text-white">{selectedRun.agent_name}</h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">Autonomous reasoning trajectory & structured payload inspect panel</p>
          </div>

          <span className={`px-3 py-1 text-xs font-bold rounded-lg ${
            selectedRun.status === 'success' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          }`}>
            Status: {selectedRun.status.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Left Column: LLM Thought Log */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-indigo-400" /> LLM Thought & Reasoning Trace
            </h4>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-indigo-200 leading-relaxed min-h-[220px]">
              {selectedRun.log_thought || "Executing LLM reasoning steps..."}
            </div>
          </div>

          {/* Right Column: Structured Output JSON */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-400" /> Agent Structured Output JSON
            </h4>
            <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto min-h-[220px]">
              {JSON.stringify(selectedRun.output_data || {}, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
