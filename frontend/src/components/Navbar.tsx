import React from 'react';
import { Bot, Sparkles, UserCheck, ShieldCheck, Code, MessageSquare, Cpu, Brain } from 'lucide-react';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  openJobModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView, openJobModal }) => {
  return (
    <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 px-6 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-xl shadow-lg shadow-indigo-500/20">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-lg text-white tracking-tight">TalentFlow-AI</h1>
            <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-full flex items-center gap-1">
              <Cpu className="w-3 h-3 animate-pulse" /> 20 Autonomous Agents
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium">Enterprise AI Recruitment & Lifecycle Orchestration Engine</p>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-slate-950/70 p-1.5 rounded-xl border border-slate-800">
        <button
          onClick={() => setActiveView('hr')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeView === 'hr' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" /> HR / Recruiter Dashboard
        </button>

        <button
          onClick={() => setActiveView('pipeline')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeView === 'pipeline' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> 20-Agent Graph
        </button>

        <button
          onClick={() => setActiveView('live-interview')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeView === 'live-interview' ? 'bg-indigo-600 text-white shadow-md' : 'text-indigo-400 hover:text-indigo-200 font-extrabold'
          }`}
        >
          <Brain className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> Live AI Interviewer (Agent 11)
        </button>

        <button
          onClick={() => setActiveView('candidate')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeView === 'candidate' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Code className="w-3.5 h-3.5" /> Coding IDE (Agent 12)
        </button>

        <button
          onClick={() => setActiveView('onboarding')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeView === 'onboarding' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" /> Onboarding & KYC
        </button>

        <button
          onClick={() => setActiveView('buddy')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeView === 'buddy' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" /> AI Employee Buddy
        </button>
      </div>

      <button
        onClick={openJobModal}
        className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 cursor-pointer"
      >
        <span>+ Create New Job</span>
      </button>
    </nav>
  );
};
