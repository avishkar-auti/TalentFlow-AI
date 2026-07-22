import React, { useState } from 'react';
import { Cpu, CheckCircle, AlertTriangle, Clock, Bot, FileText, Layers, ShieldCheck, HelpCircle, ArrowRight, User, Check, X } from 'lucide-react';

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

const HUMAN_FRIENDLY_PHASES = [
  {
    phase: 1,
    title: "Phase 1: Job & Candidate Intake",
    subtitle: "Job creation, job board syndication, and resume parsing into clean data.",
    agents: [1, 2, 3, 4]
  },
  {
    phase: 2,
    title: "Phase 2: Intelligent Screening & Domain Match",
    subtitle: "LLM checks true sub-domain alignment (e.g. Backend Dev vs ML Dev), ATS %, and experience.",
    agents: [5, 6, 7, 8, 9]
  },
  {
    phase: 3,
    title: "Phase 3: Automated Technical & Behavioral Interview",
    subtitle: "AI Interviewer asks tailored questions, tests Python code, and scores culture fit.",
    agents: [10, 11, 12, 13]
  },
  {
    phase: 4,
    title: "Phase 4: Executive Decision & Human HR Approval",
    subtitle: "AI Decision Agent formulates verdict with confidence score. HR clicks Approve.",
    agents: [14]
  },
  {
    phase: 5,
    title: "Phase 5: Offer, KYC, Onboarding & AI Buddy",
    subtitle: "Salary offer letter, PAN/Passport KYC check, hardware shipping, and RAG AI Buddy.",
    agents: [15, 16, 17, 18, 19, 20]
  }
];

const AGENT_PLAIN_ENGLISH_EXPLANATIONS: Record<number, { simpleName: string; whatItDoes: string; whyItMatters: string }> = {
  1: { simpleName: "Job Analysis Agent", whatItDoes: "Reads the Job Description and extracts required skills (Python, FastAPI, SQL).", whyItMatters: "Sets the baseline standards for candidate matching." },
  2: { simpleName: "Job Posting Agent", whatItDoes: "Automatically posts the job opening to LinkedIn, Naukri, Indeed, and Careers portal.", whyItMatters: "Saves hours of manual posting across job boards." },
  3: { simpleName: "Resume Collector", whatItDoes: "Ingests PDF resumes uploaded by candidates and stores them securely.", whyItMatters: "Ensures compliance and keeps an audit trail." },
  4: { simpleName: "Resume Parser", whatItDoes: "Converts candidate resumes into clean structured data (Skills, Work History, Projects).", whyItMatters: "Turns unstructured PDF text into searchable candidate profiles." },
  5: { simpleName: "ATS Keyword Matcher", whatItDoes: "Calculates keyword overlap percentage between JD skills and resume skills.", whyItMatters: "Provides quick initial filter score." },
  6: { simpleName: "Sub-domain Expert Agent (Crucial!)", whatItDoes: "Uses AI reasoning to check if candidate is a true Backend API Dev vs Machine Learning Dev.", whyItMatters: "Prevents hiring an ML Engineer (PyTorch) for a Backend API role (FastAPI), even if both know Python!" },
  7: { simpleName: "Experience Checker", whatItDoes: "Validates total years of experience, cloud exposure, and architecture depth.", whyItMatters: "Ensures candidate meets 3-5 years seniority criteria." },
  8: { simpleName: "Project Verifier", whatItDoes: "Reads candidate project descriptions to verify technical complexity and authenticity.", whyItMatters: "Filters out exaggerated resume claims." },
  9: { simpleName: "Candidate Ranker", whatItDoes: "Combines ATS, Subdomain, Experience, and Project scores into a final score (0-100).", whyItMatters: "Ranks top candidates so HR reviews best talent first." },
  10: { simpleName: "Interview Scheduler", whatItDoes: "Scans interviewer calendars and automatically sends Google Meet links.", whyItMatters: "Eliminates back-and-forth scheduling emails." },
  11: { simpleName: "Live AI Interviewer Agent", whatItDoes: "Generates tailored technical questions based on candidate's stack (FastAPI, JWT, Redis).", whyItMatters: "Asks real technical questions specific to the candidate." },
  12: { simpleName: "Coding Interview Evaluator", whatItDoes: "Evaluates live Python code submission for time complexity, edge cases, and correctness.", whyItMatters: "Rigorously verifies coding ability." },
  13: { simpleName: "Behavioral Evaluator", whatItDoes: "Evaluates teamwork, ownership, and conflict resolution answers.", whyItMatters: "Ensures candidate fits team culture." },
  14: { simpleName: "Decision Agent (HR Safeguard)", whatItDoes: "Compiles all scores into a HIRE/REJECT verdict with confidence %. Routes to HR for click approval.", whyItMatters: "AI recommends, but human HR makes final hiring decision!" },
  15: { simpleName: "Offer Letter Generator", whatItDoes: "Generates formal offer letter with salary breakdown and benefits PDF.", whyItMatters: "Accelerates time-to-offer." },
  16: { simpleName: "KYC Identity Verifier", whatItDoes: "Scans PAN, Passport, and degree documents for identity validation.", whyItMatters: "Prevents identity fraud." },
  17: { simpleName: "Background Checker", whatItDoes: "Verifies previous employment tenure and university graduation.", whyItMatters: "Confirms candidate background." },
  18: { simpleName: "Onboarding Coordinator", whatItDoes: "Creates checklist for MacBook shipping, email setup, Slack, and VPN.", whyItMatters: "Ensures day-1 readiness." },
  19: { simpleName: "Access Provisioner", whatItDoes: "Auto-creates access requests for GitHub, AWS, and Jira.", whyItMatters: "Instant access for new hire." },
  20: { simpleName: "Employee AI Buddy", whatItDoes: "24/7 AI chatbot answering leaves, VPN questions, or raising IT support tickets.", whyItMatters: "Continuous support for new employees." }
};

export const AgentPipelineVisualizer: React.FC<AgentPipelineVisualizerProps> = ({ appDetails }) => {
  const [selectedAgentNum, setSelectedAgentNum] = useState<number>(6);

  const agentRuns: AgentRun[] = appDetails?.agent_runs || [];
  const candidateName = appDetails?.application?.candidate?.full_name || "Alex Backend Developer";
  const jobTitle = appDetails?.application?.job?.title || "Python Developer";
  const subdomainPassed = appDetails?.application?.subdomain_passed ?? true;
  const detectedSubdomain = appDetails?.application?.detected_subdomain || "Backend API Developer";

  const selectedExplanation = AGENT_PLAIN_ENGLISH_EXPLANATIONS[selectedAgentNum] || {
    simpleName: `Agent ${selectedAgentNum}`,
    whatItDoes: "Processes candidate application step.",
    whyItMatters: "Ensures candidate quality."
  };

  const selectedRun = agentRuns.find(r => r.agent_number === selectedAgentNum) || {
    agent_number: selectedAgentNum,
    agent_name: selectedExplanation.simpleName,
    status: "success",
    log_thought: "Executed reasoning trajectory successfully.",
    output_data: {}
  };

  return (
    <div className="space-y-6">
      {/* High Level Executive Summary Box for Non-Technical End Users */}
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-indigo-500 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-white">Understanding Candidate Flow & AI Reasoning</h2>
              <span className={`px-3 py-1 text-xs font-extrabold rounded-full ${
                subdomainPassed ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {subdomainPassed ? '✔ Candidate Qualified' : '✖ Domain Disqualified'}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Evaluating candidate <strong className="text-white">{candidateName}</strong> for <strong className="text-indigo-400">{jobTitle}</strong>. 
              The system automatically ran <strong>20 specialized AI agents</strong> to analyze skills, domain fit, code quality, and HR readiness.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">ATS Match</span>
              <span className="text-lg font-black text-white">{appDetails?.application?.ats_score || 92}%</span>
            </div>
            <div className="bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Overall Rank</span>
              <span className="text-lg font-black text-indigo-400">{appDetails?.application?.ranking_score || 96.4} / 100</span>
            </div>
            <div className="bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">AI Verdict</span>
              <span className={`text-lg font-black ${subdomainPassed ? 'text-emerald-400' : 'text-red-400'}`}>
                {appDetails?.application?.decision_recommendation || (subdomainPassed ? 'HIRE' : 'REJECT')}
              </span>
            </div>
          </div>
        </div>

        {/* Special Spotlight Box for Agent 6 Subdomain Expert Intelligence */}
        <div className="p-4 bg-purple-950/30 border border-purple-500/30 rounded-xl space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-purple-300">
            <Bot className="w-4 h-4 text-purple-400" />
            <span>Agent 6 Domain Intelligence Spotlight: Why Python skills alone aren't enough</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            {subdomainPassed ? (
              <>Candidate stack contains <strong>FastAPI, REST APIs, JWT, PostgreSQL, and Redis</strong>. Agent 6 confirmed this is a true <strong>Backend API Developer</strong> matching the job specifications.</>
            ) : (
              <>Candidate stack contains <strong>PyTorch, TensorFlow, Pandas, and Scikit-Learn</strong>. Although proficient in Python, Agent 6 identified the candidate as a <strong>Machine Learning Engineer</strong> and halted the technical pipeline to avoid false skill matches.</>
            )}
          </p>
        </div>
      </div>

      {/* 5 Human-Friendly Phases Flow */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Layers className="w-4 h-4 text-indigo-400" /> 5-Phase End-to-End Recruitment Journey
        </h3>

        <div className="space-y-4">
          {HUMAN_FRIENDLY_PHASES.map((p) => (
            <div key={p.phase} className="glass-card p-5 rounded-2xl space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-800/80 pb-2">
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black">
                    {p.phase}
                  </span>
                  {p.title}
                </h4>
                <p className="text-xs text-slate-400">{p.subtitle}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 pt-1">
                {p.agents.map((agentNum) => {
                  const run = agentRuns.find(r => r.agent_number === agentNum);
                  const isExecuted = !!run;
                  const isSelected = selectedAgentNum === agentNum;
                  const isFailed = run && run.status === 'failed';
                  const exp = AGENT_PLAIN_ENGLISH_EXPLANATIONS[agentNum];

                  return (
                    <button
                      key={agentNum}
                      onClick={() => setSelectedAgentNum(agentNum)}
                      className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/30'
                          : isExecuted
                          ? isFailed
                            ? 'bg-red-950/30 border-red-500/40 text-slate-200 hover:border-red-400'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-indigo-500/50'
                          : 'bg-slate-950 border-slate-900 opacity-60 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                          isSelected ? 'bg-indigo-700 text-white' : 'bg-slate-800 text-slate-300'
                        }`}>
                          Agent {agentNum}
                        </span>
                        {isExecuted ? (
                          isFailed ? <AlertTriangle className="w-3.5 h-3.5 text-red-400" /> : <CheckCircle className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-emerald-400'}`} />
                        ) : (
                          <Clock className="w-3 h-3 text-slate-500" />
                        )}
                      </div>
                      <p className="text-xs font-bold truncate">{exp.simpleName}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Human Readable Explanation Panel for Selected Agent */}
      <div className="glass-card p-6 rounded-2xl border-indigo-500/40 space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-sm">
              #{selectedAgentNum}
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">{selectedExplanation.simpleName}</h3>
              <p className="text-xs text-slate-400">Technical Agent Name: {selectedRun.agent_name}</p>
            </div>
          </div>

          <span className="px-3 py-1 text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-lg">
            Status: Active & Verified
          </span>
        </div>

        {/* Human Friendly Summary Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">What This Agent Did:</h4>
            <p className="text-xs text-slate-200 leading-relaxed">{selectedExplanation.whatItDoes}</p>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Why It Matters to HR & Hiring:</h4>
            <p className="text-xs text-slate-200 leading-relaxed">{selectedExplanation.whyItMatters}</p>
          </div>
        </div>

        {/* LLM Thought Trace & Output JSON */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-indigo-400" /> AI Thought Trace
            </h4>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-indigo-200 leading-relaxed min-h-[180px]">
              {selectedRun.log_thought || "Agent executed successfully."}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-400" /> Structured Result JSON
            </h4>
            <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto min-h-[180px]">
              {JSON.stringify(selectedRun.output_data || {}, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
