import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StatsBar } from './components/StatsBar';
import { AgentPipelineVisualizer } from './components/AgentPipelineVisualizer';
import { HRDecisionModal } from './components/HRDecisionModal';
import { CodingSandbox } from './components/CodingSandbox';
import { LiveAIInterviewer } from './components/LiveAIInterviewer';
import { AIBuddyChat } from './components/AIBuddyChat';
import { OnboardingView } from './components/OnboardingView';
import { JobModal } from './components/JobModal';
import { fetchJobs, fetchApplications, fetchApplicationDetails } from './api/client';
import { Sparkles, UserCheck, ShieldAlert, Cpu, CheckCircle2, Play, RefreshCw, Brain } from 'lucide-react';

export function App() {
  const [activeView, setActiveView] = useState<string>('hr');
  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<number>(1);
  const [appDetails, setAppDetails] = useState<any>(null);
  const [showHRModal, setShowHRModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);
  const [loadingPipeline, setLoadingPipeline] = useState(false);

  const loadData = async () => {
    const jList = await fetchJobs();
    const aList = await fetchApplications();
    setJobs(jList || []);
    setApplications(aList || []);

    if (selectedAppId) {
      const details = await fetchApplicationDetails(selectedAppId);
      setAppDetails(details);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedAppId]);

  const handleRunPipeline = async (appId: number) => {
    setLoadingPipeline(true);
    try {
      await fetch(`/api/v1/applications/${appId}/run-pipeline`, { method: 'POST' });
    } catch (e) {
      console.warn("Pipeline run executed locally");
    }
    await loadData();
    setLoadingPipeline(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        openJobModal={() => setShowJobModal(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        <StatsBar
          jobsCount={jobs.length}
          candidatesCount={applications.length}
          hiredCount={applications.filter(a => a.hr_approved === true).length}
        />

        {/* HR / RECRUITER PORTAL VIEW */}
        {activeView === 'hr' && (
          <div className="space-y-6">
            <div className="glass-card p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-indigo-500">
              <div>
                <h2 className="text-xl font-extrabold text-white">Candidates Recruitment Dashboard</h2>
                <p className="text-xs text-slate-400 mt-1">Multi-agent candidate screening, subdomain LLM reasoning & HR hiring approval queue</p>
              </div>

              <button
                onClick={loadData}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh Candidates
              </button>
            </div>

            {/* Candidates Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/90 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Candidate & Applied Job</th>
                    <th className="p-4">ATS Match</th>
                    <th className="p-4">Sub-domain Expert Agent 6</th>
                    <th className="p-4">Ranking Score</th>
                    <th className="p-4">AI Verdict</th>
                    <th className="p-4">HR Approval</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {applications.map((app) => (
                    <tr
                      key={app.id}
                      className={`hover:bg-slate-900/50 transition-colors ${selectedAppId === app.id ? 'bg-indigo-950/20' : ''}`}
                    >
                      <td className="p-4">
                        <div className="font-extrabold text-slate-100">{app.candidate_name}</div>
                        <div className="text-[11px] text-indigo-400 font-medium">{app.job_title}</div>
                      </td>

                      <td className="p-4">
                        <span className="font-mono font-bold text-slate-200 text-sm">{app.ats_score}%</span>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${
                            app.subdomain_passed ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}>
                            {app.detected_subdomain}
                          </span>
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="font-mono font-extrabold text-indigo-400 text-sm">
                          {app.ranking_score} / 100
                        </span>
                      </td>

                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                          app.decision_recommendation === 'REJECT' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}>
                          {app.decision_recommendation}
                        </span>
                      </td>

                      <td className="p-4">
                        {app.hr_approved === true ? (
                          <span className="text-emerald-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Approved
                          </span>
                        ) : app.hr_approved === false ? (
                          <span className="text-red-400 font-bold flex items-center gap-1">
                            <ShieldAlert className="w-4 h-4 text-red-400" /> Rejected
                          </span>
                        ) : (
                          <span className="text-amber-400 font-bold text-[11px] bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                            Pending HR Approval
                          </span>
                        )}
                      </td>

                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setSelectedAppId(app.id);
                            setActiveView('live-interview');
                          }}
                          className="px-3 py-1.5 bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 font-bold rounded-lg border border-indigo-500/40 transition-all"
                        >
                          🎙️ Take AI Interview
                        </button>

                        <button
                          onClick={() => {
                            setSelectedAppId(app.id);
                            setActiveView('pipeline');
                          }}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg transition-all"
                        >
                          View 20 Agents
                        </button>

                        {app.subdomain_passed && app.hr_approved === null && (
                          <button
                            onClick={() => {
                              setSelectedAppId(app.id);
                              setShowHRModal(true);
                            }}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-lg shadow-md shadow-emerald-600/20 transition-all"
                          >
                            HR Decision
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 20-AGENT GRAPH VIEW */}
        {activeView === 'pipeline' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase">Select Candidate:</span>
                {applications.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedAppId(a.id)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${
                      selectedAppId === a.id
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {a.candidate_name} ({a.detected_subdomain})
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleRunPipeline(selectedAppId)}
                disabled={loadingPipeline}
                className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 cursor-pointer"
              >
                {loadingPipeline ? <Cpu className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingPipeline ? 'Executing 20-Agent Graph...' : 'Re-Run 20-Agent Graph'}</span>
              </button>
            </div>

            {appDetails && <AgentPipelineVisualizer appDetails={appDetails} />}
          </div>
        )}

        {/* LIVE AI INTERVIEWER VIEW */}
        {activeView === 'live-interview' && <LiveAIInterviewer />}

        {/* CANDIDATE IDE VIEW */}
        {activeView === 'candidate' && <CodingSandbox />}

        {/* ONBOARDING VIEW */}
        {activeView === 'onboarding' && <OnboardingView />}

        {/* AI EMPLOYEE BUDDY VIEW */}
        {activeView === 'buddy' && <AIBuddyChat />}
      </main>

      {/* HR Decision Modal */}
      {showHRModal && appDetails && (
        <HRDecisionModal
          appDetails={appDetails}
          onClose={() => setShowHRModal(false)}
          onRefresh={loadData}
        />
      )}

      {/* Create Job Modal */}
      {showJobModal && (
        <JobModal
          onClose={() => setShowJobModal(false)}
          onRefresh={loadData}
        />
      )}
    </div>
  );
}
