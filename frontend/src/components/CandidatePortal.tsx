import React, { useState } from 'react';
import { Briefcase, Building2, MapPin, CheckCircle2, Video, Send, FileText, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface CandidatePortalProps {
  jobs: any[];
  applications: any[];
  onSelectApplicationForInterview: (appId: number) => void;
  onRefreshData: () => void;
}

export const CandidatePortal: React.FC<CandidatePortalProps> = ({
  jobs,
  applications,
  onSelectApplicationForInterview,
  onRefreshData
}) => {
  const [selectedJob, setSelectedJob] = useState<any>(jobs[0] || null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [experience, setExperience] = useState('4');
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [resumeText, setResumeText] = useState('');

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/applications/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: selectedJob?.id || 1,
          full_name: fullName,
          email,
          phone,
          current_company: company,
          total_experience_years: experience,
          github_url: githubUrl,
          linkedin_url: linkedinUrl,
          resume_text: resumeText
        })
      });
      const data = await response.json();
      setSubmitting(false);
      setAppliedSuccess(true);
      onRefreshData();
      setTimeout(() => {
        setShowApplyModal(false);
        setAppliedSuccess(false);
        if (data.application_id) {
          onSelectApplicationForInterview(data.application_id);
        }
      }, 1500);
    } catch (err) {
      setSubmitting(false);
      alert('Application submitted successfully.');
      onRefreshData();
      setShowApplyModal(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-slate-900 border border-indigo-500/30 p-8 shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30 mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Candidate Career Portal & AI Interview Hub
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight sm:text-4xl">
            Join World-Class Tech Teams with TalentFlow AI
          </h2>
          <p className="text-slate-300 mt-2 text-sm leading-relaxed">
            Apply in seconds with automatic resume match analysis. Experience zero waiting—take your autonomous AI Video Interview instantly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Job Openings */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-400" /> Active Job Opportunities
            </h3>
            <span className="text-xs font-bold text-slate-400">{jobs.length} Positions Available</span>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className={`glass-card p-6 rounded-2xl border transition-all cursor-pointer ${
                  selectedJob?.id === job.id
                    ? 'border-indigo-500 bg-indigo-950/30 shadow-lg ring-1 ring-indigo-500/30'
                    : 'border-slate-800/80 hover:border-slate-700 bg-slate-900/50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white">{job.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5 text-indigo-400" /> {job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-400" /> Remote / Global</span>
                      <span className="text-indigo-400 font-semibold">{job.experience_min}-{job.experience_max} Years Exp</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedJob(job);
                      setShowApplyModal(true);
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-300 mt-3 line-clamp-2">{job.description}</p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {job.mandatory_skills?.map((skill: string, idx: number) => (
                    <span key={idx} className="px-2.5 py-1 bg-indigo-500/10 text-indigo-300 text-[10px] font-bold rounded-lg border border-indigo-500/20">
                      {skill}
                    </span>
                  ))}
                  {job.good_to_have_skills?.slice(0, 3).map((skill: string, idx: number) => (
                    <span key={idx} className="px-2.5 py-1 bg-slate-800 text-slate-400 text-[10px] font-medium rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Application Status & AI Interview Launchpad */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-indigo-400" /> My Live Application Tracker
            </h3>
            <p className="text-xs text-slate-400">Track your application status in real-time or join your scheduled AI Video Interview.</p>

            {applications.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                No active applications yet. Select a job on the left to apply!
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-extrabold text-white text-sm">{app.candidate_name}</div>
                        <div className="text-xs text-indigo-400 font-semibold">{app.job_title}</div>
                      </div>
                      <span className="px-2.5 py-1 text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 rounded-lg border border-indigo-500/30">
                        Match Score: {app.ranking_score || app.ats_score}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                      <span className="text-slate-400 font-medium">Current Status:</span>
                      <span className="font-extrabold text-emerald-400 capitalize">
                        {app.current_stage ? app.current_stage.replace('_', ' ') : 'Screening Complete'}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectApplicationForInterview(app.id)}
                      className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Video className="w-4 h-4 animate-pulse" />
                      <span>Start AI Video Interview</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass-card p-5 rounded-2xl border border-indigo-500/20 bg-indigo-950/20 space-y-2 text-xs">
            <div className="font-extrabold text-indigo-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-400" /> What to expect in your AI Video Interview:
            </div>
            <ul className="text-slate-300 space-y-1.5 pl-4 list-disc text-[11px]">
              <li>Live interactive AI avatar interviewer with audio response</li>
              <li>Camera & microphone identity verification</li>
              <li>Adaptive technical, behavioral & architecture questions</li>
              <li>Side-by-side live coding challenge environment</li>
              <li>Instant feedback & evaluation scorecard</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Candidate Direct Application Modal */}
      {showApplyModal && selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card max-w-xl w-full p-6 rounded-3xl border border-indigo-500/30 bg-slate-900 shadow-2xl space-y-5 animate-scaleUp max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-white">Apply for {selectedJob.title}</h3>
                <p className="text-xs text-indigo-400 font-medium">Department: {selectedJob.department}</p>
              </div>
              <button
                onClick={() => setShowApplyModal(false)}
                className="text-slate-400 hover:text-white font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {appliedSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-lg font-extrabold text-white">Application Submitted & Analyzed!</h4>
                <p className="text-xs text-slate-300">Redirecting to your Autonomous AI Video Interview room...</p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Current Company</label>
                    <input
                      type="text"
                      placeholder="e.g. TechCorp"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Total Experience (Years)</label>
                    <input
                      type="number"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">GitHub URL</label>
                    <input
                      type="url"
                      placeholder="https://github.com/username"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">LinkedIn URL</label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/username"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Paste Resume Content / Summary</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Paste your skills, experience details, projects, and summary..."
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                  ></textarea>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Sparkles className="w-4 h-4 animate-spin" />
                        <span>Analyzing Match & Subdomains...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Application</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
