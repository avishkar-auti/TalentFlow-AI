import React, { useState } from 'react';
import { CheckCircle2, XCircle, ShieldAlert, Sparkles, UserCheck, ThumbsUp, ThumbsDown } from 'lucide-react';
import { submitHRDecision } from '../api/client';

interface HRDecisionModalProps {
  appDetails: any;
  onClose: () => void;
  onRefresh: () => void;
}

export const HRDecisionModal: React.FC<HRDecisionModalProps> = ({ appDetails, onClose, onRefresh }) => {
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const app = appDetails?.application;
  const candidateName = app?.candidate?.full_name || "Alex Backend Developer";
  const recommendation = app?.decision_recommendation || "HIRE";
  const isApproved = app?.hr_approved === true;

  const handleDecision = async (approved: boolean) => {
    setLoading(true);
    await submitHRDecision(app.id, approved, notes || (approved ? "HR approved after reviewing 20-agent recommendations." : "Rejected by HR."));
    setLoading(false);
    setStatusMessage(approved ? "Candidate HIRE Approved! Offer Letter & Onboarding Initiated." : "Candidate Rejection Confirmed.");
    setTimeout(() => {
      onRefresh();
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-card max-w-xl w-full p-6 rounded-3xl border-indigo-500/40 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white text-lg font-bold"
        >
          ✕
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">Human HR Hiring Approval</h3>
            <p className="text-xs text-slate-400">Review AI Decision Agent recommendation for {candidateName}</p>
          </div>
        </div>

        {statusMessage && (
          <div className="mb-4 p-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold text-center">
            {statusMessage}
          </div>
        )}

        {/* AI Recommendation Summary Box */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-3 mb-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase">AI Recommendation</span>
            <span className={`px-3 py-1 text-xs font-extrabold rounded-full ${
              recommendation === 'HIRE' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {recommendation}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">AI Confidence Score:</span>
            <span className="font-extrabold text-indigo-400 text-sm">94.0% Confidence</span>
          </div>

          <div className="pt-2 border-t border-slate-800 text-xs space-y-2">
            <div>
              <p className="font-bold text-slate-300 mb-1">Key Strengths:</p>
              <ul className="space-y-1 text-slate-400">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Strong backend knowledge</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Excellent FastAPI microservices design</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Good SQL & query indexing depth</li>
              </ul>
            </div>

            <div>
              <p className="font-bold text-slate-300 mb-1">Minor Areas for Growth:</p>
              <ul className="space-y-1 text-slate-400">
                <li className="flex items-center gap-1.5"><ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Weak AWS hands-on depth (Can be trained on-the-job)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* HR Notes input */}
        <div className="mb-5">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
            HR Decision Notes & Comments:
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add HR notes regarding salary approval or team placement..."
            rows={2}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Human Buttons */}
        <div className="flex items-center gap-3">
          <button
            disabled={loading}
            onClick={() => handleDecision(true)}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ThumbsUp className="w-4 h-4" /> Approve Hire & Dispatch Offer
          </button>

          <button
            disabled={loading}
            onClick={() => handleDecision(false)}
            className="py-3 px-4 bg-slate-800 hover:bg-red-900/40 text-red-300 font-bold text-xs rounded-xl border border-red-500/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ThumbsDown className="w-4 h-4" /> Reject
          </button>
        </div>
      </div>
    </div>
  );
};
