import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StatsBar } from './components/StatsBar';
import { KanbanBoard } from './components/KanbanBoard';
import { CandidatePortal } from './components/CandidatePortal';
import { LiveAIInterviewer } from './components/LiveAIInterviewer';
import { CandidateProfileModal } from './components/CandidateProfileModal';
import { OfferManagementView } from './components/OfferManagementView';
import { AIBuddyChat } from './components/AIBuddyChat';
import { AgentPipelineVisualizer } from './components/AgentPipelineVisualizer';
import { JobModal } from './components/JobModal';
import { fetchJobs, fetchApplications, fetchApplicationDetails } from './api/client';
import { Sparkles, RefreshCw, Cpu, CheckCircle2 } from 'lucide-react';

export function App() {
  const [activeView, setActiveView] = useState<string>('kanban');
  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<number>(1);
  const [appDetails, setAppDetails] = useState<any>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);
  const [loadingPipeline, setLoadingPipeline] = useState(false);

  const loadData = async () => {
    try {
      const jList = await fetchJobs();
      const aList = await fetchApplications();
      setJobs(jList || []);
      setApplications(aList || []);

      if (selectedAppId) {
        const details = await fetchApplicationDetails(selectedAppId);
        setAppDetails(details);
      }
    } catch (err) {
      console.warn("Using stored backend state:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedAppId]);

  const handleSelectCandidate = async (app: any) => {
    setSelectedAppId(app.id);
    const details = await fetchApplicationDetails(app.id);
    setAppDetails(details);
    setShowProfileModal(true);
  };

  const handleSelectApplicationForInterview = (appId: number) => {
    setSelectedAppId(appId);
    setActiveView('ai-video-interview');
  };

  const handleRunPipeline = async (appId: number) => {
    setLoadingPipeline(true);
    try {
      await fetch(`/api/v1/applications/${appId}/run-pipeline`, { method: 'POST' });
    } catch (e) {
      console.warn("Pipeline re-execution local trigger");
    }
    await loadData();
    setLoadingPipeline(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white font-sans antialiased">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        openJobModal={() => setShowJobModal(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        <StatsBar
          jobsCount={jobs.length}
          candidatesCount={applications.length}
          hiredCount={applications.filter((a) => a.hr_approved === true).length}
        />

        {/* 1. RECRUITMENT KANBAN PIPELINE VIEW */}
        {(activeView === 'kanban' || activeView === 'hr') && (
          <KanbanBoard
            applications={applications}
            onSelectCandidate={handleSelectCandidate}
            onTakeAIInterview={handleSelectApplicationForInterview}
            onRefreshData={loadData}
          />
        )}

        {/* 2. CANDIDATE PORTAL VIEW */}
        {activeView === 'candidate-portal' && (
          <CandidatePortal
            jobs={jobs}
            applications={applications}
            onSelectApplicationForInterview={handleSelectApplicationForInterview}
            onRefreshData={loadData}
          />
        )}

        {/* 3. AUTONOMOUS AI VIDEO INTERVIEWER VIEW */}
        {activeView === 'ai-video-interview' && (
          <LiveAIInterviewer
            applicationId={selectedAppId}
            onFinish={() => setActiveView('kanban')}
          />
        )}

        {/* 4. OFFERS & KYC COMPLIANCE VIEW */}
        {activeView === 'offers' && (
          <OfferManagementView
            applications={applications}
            onRefreshData={loadData}
          />
        )}

        {/* 5. EMPLOYEE PORTAL & AI BUDDY CHAT */}
        {activeView === 'buddy' && <AIBuddyChat />}

        {/* 6. BACKGROUND MULTI-AGENT TELEMETRY MONITOR (OPTIONAL ADMIN MONITOR) */}
        {activeView === 'telemetry' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              <div>
                <h3 className="text-sm font-extrabold text-white">System Telemetry & Multi-Agent Execution Log</h3>
                <p className="text-xs text-slate-400">Background agent orchestration state and LLM reasoning logs</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleRunPipeline(selectedAppId)}
                  disabled={loadingPipeline}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 cursor-pointer"
                >
                  {loadingPipeline ? <Cpu className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                  <span>{loadingPipeline ? 'Executing Agent Graph...' : 'Re-run Background Graph'}</span>
                </button>
              </div>
            </div>

            {appDetails && <AgentPipelineVisualizer appDetails={appDetails} />}
          </div>
        )}
      </main>

      {/* CANDIDATE PROFILE MODAL */}
      {showProfileModal && appDetails && (
        <CandidateProfileModal
          appDetails={appDetails}
          onClose={() => setShowProfileModal(false)}
          onRefresh={loadData}
        />
      )}

      {/* PUBLISH NEW JOB MODAL */}
      {showJobModal && (
        <JobModal
          onClose={() => setShowJobModal(false)}
          onRefresh={loadData}
        />
      )}
    </div>
  );
}
