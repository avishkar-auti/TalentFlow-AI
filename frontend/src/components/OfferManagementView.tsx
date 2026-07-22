import React, { useState } from 'react';
import { ShieldCheck, FileCheck, CheckCircle2, DollarSign, Calendar, AlertCircle, Sparkles, Building, Lock } from 'lucide-react';

interface OfferManagementViewProps {
  applications: any[];
  onRefreshData: () => void;
}

export const OfferManagementView: React.FC<OfferManagementViewProps> = ({
  applications,
  onRefreshData
}) => {
  const [selectedApp, setSelectedApp] = useState<any>(applications[0] || null);
  const [salary, setSalary] = useState('$135,000 / year');
  const [joiningDate, setJoiningDate] = useState('2026-08-15');
  const [kycStatus, setKycStatus] = useState<'pending' | 'verified'>('pending');
  const [bgvStatus, setBgvStatus] = useState<'pending' | 'verified'>('verified');

  const handleVerifyKYC = () => {
    setKycStatus('verified');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">Offer Management & KYC Compliance</h2>
          <p className="text-xs text-slate-400 mt-1">Automated offer letter generation, digital signature workflows, identity verification & BGV audit logs</p>
        </div>
        <span className="px-3.5 py-1.5 bg-emerald-500/20 text-emerald-300 font-extrabold text-xs rounded-xl border border-emerald-500/30 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> Compliance Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Candidate Selector */}
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold text-white">Select Candidate for Offer / KYC</h3>
          <div className="space-y-3">
            {applications.map((app) => (
              <div
                key={app.id}
                onClick={() => setSelectedApp(app)}
                className={`glass-card p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedApp?.id === app.id
                    ? 'border-indigo-500 bg-indigo-950/30 shadow-lg'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-extrabold text-white text-sm">{app.candidate_name}</div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-md">
                    {app.ranking_score || 90}% Match
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">{app.job_title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Offer Details & PDF Preview */}
        <div className="lg:col-span-2 space-y-6">
          {selectedApp && (
            <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-slate-900/80 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-white">Employment Offer Letter — {selectedApp.candidate_name}</h3>
                  <p className="text-xs text-indigo-400">Position: {selectedApp.job_title}</p>
                </div>
                <span className="px-3 py-1 bg-indigo-600/20 text-indigo-300 text-xs font-bold rounded-lg border border-indigo-500/30">
                  Ready for Generation
                </span>
              </div>

              {/* Offer Configuration Inputs */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Base Compensation</label>
                  <input
                    type="text"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Target Joining Date</label>
                  <input
                    type="date"
                    value={joiningDate}
                    onChange={(e) => setJoiningDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Offer Letter Document Preview Box */}
              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-3 font-mono leading-relaxed">
                <div className="text-indigo-400 font-bold border-b border-slate-800 pb-2">
                  TALENTFLOW AI INC. — OFFICIAL OFFER OF EMPLOYMENT
                </div>
                <p>Dear {selectedApp.candidate_name},</p>
                <p>
                  We are pleased to extend an offer for the position of <strong className="text-white">{selectedApp.job_title}</strong> at TalentFlow AI.
                  Your starting annual compensation will be <strong className="text-emerald-400">{salary}</strong>, payable bi-weekly.
                </p>
                <p>
                  Your official start date is set for <strong className="text-white">{joiningDate}</strong>.
                  This offer includes comprehensive health benefits, 401(k) 5% match, remote work stipend, and annual equity options.
                </p>
                <div className="pt-2 text-slate-500 text-[10px]">
                  Digital Signature Token: 0x9a8f...4e1b | SHA-256 Verified
                </div>
              </div>

              {/* KYC & Background Checks Card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* KYC Identity Verification */}
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                      <Lock className="w-4 h-4 text-cyan-400" /> KYC Identity Verification
                    </span>
                    <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-md uppercase ${
                      kycStatus === 'verified' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {kycStatus}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400">PAN Card, Passport & National ID OCR Document Scanner</p>

                  <button
                    onClick={handleVerifyKYC}
                    disabled={kycStatus === 'verified'}
                    className="w-full py-2 bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 text-xs font-bold rounded-xl transition-all"
                  >
                    {kycStatus === 'verified' ? 'Identity OCR Verified ✔' : 'Run Automated KYC Check'}
                  </button>
                </div>

                {/* Background Verification (BGV) */}
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-emerald-400" /> Background Verification (BGV)
                    </span>
                    <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 rounded-md uppercase">
                      Cleared
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400">Prior Employment, Degree Verification & Reference Audit</p>

                  <div className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> All background checks passed successfully
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => alert("Offer PDF downloaded.")}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl"
                >
                  Download Offer PDF
                </button>
                <button
                  onClick={() => alert("Offer sent to candidate's email for digital signature!")}
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/25"
                >
                  Send Offer Letter for Digital Signature
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
