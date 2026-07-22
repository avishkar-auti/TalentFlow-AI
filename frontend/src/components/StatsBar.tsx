import React from 'react';
import { Briefcase, Users, CheckCircle2, Cpu, Zap, Activity } from 'lucide-react';

interface StatsBarProps {
  jobsCount: number;
  candidatesCount: number;
  hiredCount: number;
}

export const StatsBar: React.FC<StatsBarProps> = ({ jobsCount, candidatesCount, hiredCount }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="glass-card p-4 rounded-2xl flex items-center justify-between border-l-4 border-l-indigo-500">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Job Posts</p>
          <p className="text-2xl font-extrabold text-white mt-1">{jobsCount}</p>
        </div>
        <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
          <Briefcase className="w-6 h-6" />
        </div>
      </div>

      <div className="glass-card p-4 rounded-2xl flex items-center justify-between border-l-4 border-l-purple-500">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Applications Ingested</p>
          <p className="text-2xl font-extrabold text-white mt-1">{candidatesCount}</p>
        </div>
        <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
          <Users className="w-6 h-6" />
        </div>
      </div>

      <div className="glass-card p-4 rounded-2xl flex items-center justify-between border-l-4 border-l-emerald-500">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">HR Approved Hires</p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1">{hiredCount}</p>
        </div>
        <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
          <CheckCircle2 className="w-6 h-6" />
        </div>
      </div>

      <div className="glass-card p-4 rounded-2xl flex items-center justify-between border-l-4 border-l-cyan-500">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Subdomain Reasoning</p>
          <p className="text-2xl font-extrabold text-cyan-400 mt-1">99.4% Accuracy</p>
        </div>
        <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
          <Zap className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
