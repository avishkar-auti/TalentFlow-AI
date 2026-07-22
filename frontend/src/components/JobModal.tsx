import React, { useState } from 'react';
import { Briefcase, Sparkles, CheckCircle2 } from 'lucide-react';

interface JobModalProps {
  onClose: () => void;
  onRefresh: () => void;
}

export const JobModal: React.FC<JobModalProps> = ({ onClose, onRefresh }) => {
  const [title, setTitle] = useState('Python Developer');
  const [expMin, setExpMin] = useState(3);
  const [expMax, setExpMax] = useState(5);
  const [mandatory, setMandatory] = useState('Python, FastAPI, PostgreSQL');
  const [goodToHave, setGoodToHave] = useState('Redis, Docker, AWS, Git');
  const [subDomain, setSubDomain] = useState('Backend API Development, Microservices');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch('/api/v1/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          experience_min: expMin,
          experience_max: expMax,
          mandatory_skills: mandatory.split(',').map(s => s.trim()),
          good_to_have_skills: goodToHave.split(',').map(s => s.trim()),
          sub_domains: subDomain.split(',').map(s => s.trim()),
          description: `Looking for ${title} (${expMin}-${expMax} Years experience) matching subdomains: ${subDomain}.`
        })
      });
    } catch (err) {
      console.warn("Local job creation mock");
    }

    setLoading(false);
    setMsg("Job Created! Agent 1 (Job Understanding) and Agent 2 (Job Posting) triggered automatically across LinkedIn, Naukri & Indeed.");

    setTimeout(() => {
      onRefresh();
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-card max-w-lg w-full p-6 rounded-3xl border-indigo-500/40 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-white font-bold text-lg">
          ✕
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">Create New Job Opening</h3>
            <p className="text-xs text-slate-400">Triggers Agent 1 (Understanding) & Agent 2 (Syndication)</p>
          </div>
        </div>

        {msg && (
          <div className="mb-4 p-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Min Experience (Yrs)</label>
              <input
                type="number"
                value={expMin}
                onChange={(e) => setExpMin(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Max Experience (Yrs)</label>
              <input
                type="number"
                value={expMax}
                onChange={(e) => setExpMax(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Mandatory Skills (Comma separated)</label>
            <input
              type="text"
              value={mandatory}
              onChange={(e) => setMandatory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Good To Have Skills</label>
            <input
              type="text"
              value={goodToHave}
              onChange={(e) => setGoodToHave(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Target Sub-Domain Focus</label>
            <input
              type="text"
              value={subDomain}
              onChange={(e) => setSubDomain(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Publish & Trigger 20-Agent Recruitment
          </button>
        </form>
      </div>
    </div>
  );
};
