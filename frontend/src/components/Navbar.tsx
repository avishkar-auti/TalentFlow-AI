import React from 'react';
import { Bot, UserCheck, Video, ShieldCheck, Code, MessageSquare, Kanban, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  openJobModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView, openJobModal }) => {
  return (
    <nav className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl sticky top-0 z-50 px-6 py-3 flex items-center justify-between shadow-xl">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveView('kanban')}>
        <div className="p-2 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 rounded-xl shadow-lg shadow-indigo-500/25">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-black text-lg text-white tracking-tight">TalentFlow AI</h1>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full uppercase tracking-wider">
              Enterprise OS
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">Autonomous Talent & Recruitment Platform</p>
        </div>
      </div>

      {/* Primary Role Navigation Tabs */}
      <div className="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800/80 shadow-inner">
        <button
          onClick={() => setActiveView('kanban')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeView === 'kanban' || activeView === 'hr'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Kanban className="w-4 h-4 text-indigo-300" />
          <span>Candidate Pipeline</span>
        </button>

        <button
          onClick={() => setActiveView('candidate-portal')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeView === 'candidate-portal'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <UserCheck className="w-4 h-4 text-cyan-400" />
          <span>Candidate Portal</span>
        </button>

        <button
          onClick={() => setActiveView('ai-video-interview')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeView === 'ai-video-interview'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md ring-2 ring-indigo-500/40'
              : 'text-indigo-400 hover:text-indigo-200 hover:bg-indigo-950/40 font-extrabold'
          }`}
        >
          <Video className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span>AI Video Interviewer</span>
        </button>

        <button
          onClick={() => setActiveView('offers')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeView === 'offers'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Offers & KYC</span>
        </button>

        <button
          onClick={() => setActiveView('buddy')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeView === 'buddy'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-purple-400" />
          <span>Employee AI Buddy</span>
        </button>

        <button
          onClick={() => setActiveView('telemetry')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
            activeView === 'telemetry'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
          }`}
          title="Background Execution Telemetry"
        >
          <Sparkles className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden sm:inline">Telemetry</span>
        </button>
      </div>

      {/* Create Job Action */}
      <button
        onClick={openJobModal}
        className="px-4 py-2 text-xs font-extrabold text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:to-pink-600 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
      >
        <span>+ Publish Job</span>
      </button>
    </nav>
  );
};
