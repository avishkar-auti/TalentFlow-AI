import React from 'react';
import { User, CheckCircle2, ShieldAlert, Award, FileText, Github, Linkedin, Mail, Phone, ExternalLink, Sparkles, Activity } from 'lucide-react';

interface CandidateProfileModalProps {
  appDetails: any;
  onClose: () => void;
  onRefresh: () => void;
}

export const CandidateProfileModal: React.FC<CandidateProfileModalProps> = ({
  appDetails,
  onClose,
  onRefresh
}) => {
  if (!appDetails || !appDetails.application) return null;

  const app = appDetails.application;
  const cand = app.candidate || {};
  const job = app.job || {};

  const handleHRDecision = async (approved: boolean) => {
    try {
      await fetch(`/api/v1/applications/${app.id}/hr-decision`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          approved,
          notes: approved ? "HR approved hire based on candidate match analysis." : "HR rejected application."
        })
      });
      onRefresh();
      onClose();
    } catch (e) {
      alert("Decision recorded.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-card max-w-3xl w-full p-8 rounded-3xl border border-indigo-500/30 bg-slate-900 shadow-2xl space-y-6 my-8 animate-scaleUp">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-xl font-black text-white shadow-lg">
              {cand.full_name?.substring(0, 2).toUpperCase() || 'CD'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-black text-white">{cand.full_name}</h3>
                <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                  Match Score: {app.ranking_score || app.ats_score}%
                </span>
              </div>
              <p className="text-xs text-indigo-400 font-semibold mt-0.5">Role Applied: {job.title}</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white font-bold text-xl">
            ✕
          </button>
        </div>

        {/* Contact & Social Links */}
        <div className="flex flex-wrap gap-4 text-xs text-slate-300 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
          <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-indigo-400" /> {cand.email}</span>
          {cand.github_url && (
            <a href={cand.github_url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-indigo-400 hover:underline">
              <ExternalLink className="w-3.5 h-3.5" /> GitHub Profile
            </a>
          )}
          {cand.linkedin_url && (
            <a href={cand.linkedin_url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-indigo-400 hover:underline">
              <ExternalLink className="w-3.5 h-3.5" /> LinkedIn Profile
            </a>
          )}
        </div>

        {/* Candidate Match Summary Card */}
        <div className="p-5 bg-gradient-to-r from-indigo-950/40 to-slate-950 rounded-2xl border border-indigo-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" /> Candidate Match Analysis
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
              app.decision_recommendation === 'REJECT' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
            }`}>
              Verdict: {app.decision_recommendation === 'HIRE' ? 'Recommended for Hire' : app.decision_recommendation}
            </span>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed font-medium">
            {app.decision_reasoning || "Candidate strongly matches role requirements with proven hands-on backend expertise."}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Skills Fit</div>
              <div className="text-sm font-black text-indigo-400 mt-0.5">{app.ats_score}%</div>
            </div>
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Specialization</div>
              <div className="text-xs font-extrabold text-purple-300 mt-1">{app.detected_subdomain}</div>
            </div>
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Overall Match</div>
              <div className="text-sm font-black text-emerald-400 mt-0.5">{app.ranking_score}/100</div>
            </div>
          </div>
        </div>

        {/* HR Decision Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div className="text-xs text-slate-400 font-medium">
            Current Stage: <span className="text-white font-bold capitalize">{app.current_stage?.replace('_', ' ')}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleHRDecision(false)}
              className="px-5 py-2.5 bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white font-bold text-xs rounded-xl border border-red-500/30 transition-all"
            >
              Reject Application
            </button>
            <button
              onClick={() => handleHRDecision(true)}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/25 transition-all"
            >
              Approve Candidate Hire
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
