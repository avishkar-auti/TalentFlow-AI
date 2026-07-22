import React, { useState } from 'react';
import { Sparkles, User, Video, ShieldCheck, CheckCircle2, FileText, ArrowRight, UserCheck, Search, Filter } from 'lucide-react';

interface KanbanBoardProps {
  applications: any[];
  onSelectCandidate: (app: any) => void;
  onTakeAIInterview: (appId: number) => void;
  onRefreshData: () => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  applications,
  onSelectCandidate,
  onTakeAIInterview,
  onRefreshData
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const columns = [
    { id: 'applied', label: 'Applied', color: 'indigo' },
    { id: 'screening', label: 'Screen Candidates', color: 'purple' },
    { id: 'recruiter_review', label: 'Recruiter Review', color: 'cyan' },
    { id: 'interview_scheduled', label: 'Interview Scheduled', color: 'blue' },
    { id: 'interview_completed', label: 'AI Interview Complete', color: 'amber' },
    { id: 'hiring_manager', label: 'Hiring Manager Review', color: 'orange' },
    { id: 'offer_sent', label: 'Ready for Offer', color: 'emerald' },
    { id: 'kyc_bgv', label: 'KYC & BGV Check', color: 'teal' },
    { id: 'onboarded', label: 'Employee Onboarded', color: 'green' }
  ];

  const handleStageChange = async (appId: number, newStage: string) => {
    try {
      await fetch(`/api/v1/applications/${appId}/update-stage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: newStage })
      });
      onRefreshData();
    } catch (e) {
      console.warn("Stage updated locally");
      onRefreshData();
    }
  };

  const filteredApps = applications.filter((app) =>
    app.candidate_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.job_title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-card p-5 rounded-2xl border border-slate-800">
        <div>
          <h2 className="text-xl font-black text-white">Recruitment Kanban Board</h2>
          <p className="text-xs text-slate-400 mt-0.5">Automated end-to-end recruitment lifecycle and candidate pipeline stages</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search candidate or job..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            onClick={onRefreshData}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold rounded-xl border border-slate-800"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Kanban Columns */}
      <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-thin">
        {columns.map((col) => {
          const columnApps = filteredApps.filter(
            (app) => (app.current_stage || 'applied') === col.id || (col.id === 'applied' && !app.current_stage)
          );

          return (
            <div
              key={col.id}
              className="w-80 flex-shrink-0 bg-slate-900/60 rounded-2xl border border-slate-800/80 p-4 flex flex-col justify-between min-h-[550px]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                    <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">{col.label}</h3>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-extrabold bg-slate-800 text-slate-300 rounded-full">
                    {columnApps.length}
                  </span>
                </div>

                {/* Candidate Cards in column */}
                <div className="space-y-3">
                  {columnApps.length === 0 ? (
                    <div className="py-12 text-center text-slate-600 text-xs font-medium border border-dashed border-slate-800/60 rounded-xl">
                      No candidates in this stage
                    </div>
                  ) : (
                    columnApps.map((app) => (
                      <div
                        key={app.id}
                        onClick={() => onSelectCandidate(app)}
                        className="glass-card p-4 rounded-xl border border-slate-800 hover:border-indigo-500/50 bg-slate-950/80 transition-all shadow-md space-y-3 cursor-pointer group"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-extrabold text-white text-xs group-hover:text-indigo-300 transition-colors">
                              {app.candidate_name}
                            </div>
                            <div className="text-[11px] text-indigo-400 font-medium mt-0.5">{app.job_title}</div>
                          </div>
                          <span className="px-2 py-0.5 text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 rounded-md border border-indigo-500/30">
                            {app.ranking_score || app.ats_score}%
                          </span>
                        </div>

                        {/* Specialization tag */}
                        {app.detected_subdomain && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold text-slate-400">Domain:</span>
                            <span className="px-2 py-0.5 bg-purple-500/10 text-purple-300 text-[10px] font-bold rounded border border-purple-500/20">
                              {app.detected_subdomain}
                            </span>
                          </div>
                        )}

                        {/* Recommendation badge */}
                        {app.decision_recommendation && (
                          <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-[11px]">
                            <span className="text-slate-400 font-medium">AI Hiring Verdict:</span>
                            <span className={`font-extrabold ${app.decision_recommendation === 'REJECT' ? 'text-red-400' : 'text-emerald-400'}`}>
                              {app.decision_recommendation === 'HIRE' ? 'Recommended Hire' : app.decision_recommendation}
                            </span>
                          </div>
                        )}

                        {/* Action buttons on card */}
                        <div className="flex items-center justify-between pt-1 gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onTakeAIInterview(app.id);
                            }}
                            className="flex-1 py-1.5 bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 text-[10px] font-bold rounded-lg border border-indigo-500/30 transition-all flex items-center justify-center gap-1"
                          >
                            <Video className="w-3 h-3 text-indigo-300" />
                            <span>AI Interview</span>
                          </button>

                          <select
                            value={col.id}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleStageChange(app.id, e.target.value)}
                            className="py-1 px-2 bg-slate-900 text-slate-300 border border-slate-800 rounded-lg text-[10px] font-bold focus:outline-none"
                          >
                            {columns.map((c) => (
                              <option key={c.id} value={c.id}>Move to {c.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
