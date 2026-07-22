import React from 'react';
import { ShieldCheck, CheckCircle2, Laptop, Mail, Key, Shield, Award, Clock } from 'lucide-react';

export const OnboardingView: React.FC = () => {
  const items = [
    { title: "Order MacBook Pro 16 M3 Max", category: "Hardware", status: "SHIPPED", icon: Laptop },
    { title: "Provision Corporate Google Workspace Email", category: "IT", status: "COMPLETED", icon: Mail },
    { title: "Invite to Microsoft Teams & Slack channels", category: "Communication", status: "COMPLETED", icon: CheckCircle2 },
    { title: "Configure Cisco AnyConnect VPN profile", category: "Security", status: "PROVISIONED", icon: Key },
    { title: "Jira & Confluence workspace setup", category: "Tools", status: "ACTIVE", icon: Shield },
    { title: "KYC Verification (PAN & Passport OCR)", category: "Compliance", status: "VERIFIED_PASSED", icon: ShieldCheck },
    { title: "Background Check (Degree & Work History)", category: "Compliance", status: "CLEARED_GREEN", icon: Award }
  ];

  return (
    <div className="space-y-6">
      <div className="glass-card p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-emerald-500">
        <div>
          <h2 className="text-xl font-extrabold text-white">Agent 16 - 19 — Compliance & Onboarding Portal</h2>
          <p className="text-xs text-slate-400 mt-1">KYC document extraction, background checks, hardware shipping, and RBAC access provisioning.</p>
        </div>
        <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-2 rounded-xl text-xs font-black">
          Onboarding Progress: 85% Completed
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="glass-card p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-slate-900 text-indigo-400 rounded-lg border border-slate-800">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{item.title}</h4>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">{item.category}</span>
                </div>
              </div>

              <span className="px-2.5 py-1 text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-lg">
                {item.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
