import React, { useState } from 'react';
import { MessageSquare, Send, Bot, User, Sparkles, CheckCircle2, Ticket } from 'lucide-react';
import { askAIBuddy } from '../api/client';

export const AIBuddyChat: React.FC = () => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; action?: string }>>([
    {
      sender: 'ai',
      text: "Hi Alex! 👋 I am your Employee AI Buddy (Agent 20). I can help answer HR leave policies, IT setup, VPN access, GitHub permissions, or create IT tickets for hardware & software."
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim()) return;

    const newMsgs = [...messages, { sender: 'user' as const, text: textToSend }];
    setMessages(newMsgs);
    if (!queryText) setInput('');
    setLoading(true);

    const res = await askAIBuddy(textToSend, "Alex Developer");
    setLoading(false);

    setMessages([
      ...newMsgs,
      {
        sender: 'ai' as const,
        text: res.answer || "Processing your request.",
        action: res.action_taken || "RAG Knowledge Base Answered"
      }
    ]);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="glass-card p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-cyan-500">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/30">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">Agent 20 — Employee AI Buddy</h2>
            <p className="text-xs text-slate-400">Post-onboarding HR & IT RAG Assistant</p>
          </div>
        </div>
        <span className="px-3 py-1 text-xs font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-full flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> RAG Knowledge Base Active
        </span>
      </div>

      {/* Suggested Chips */}
      <div className="flex flex-wrap gap-2">
        {["How do I get VPN access?", "How many paid leaves do I have?", "How to request GitHub write access?", "Reset password link"].map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-indigo-950/60 border border-slate-800 hover:border-indigo-500/40 text-slate-300 hover:text-indigo-300 rounded-xl transition-all cursor-pointer"
          >
            💬 {q}
          </button>
        ))}
      </div>

      {/* Chat Window */}
      <div className="glass-card rounded-2xl flex flex-col h-[480px] overflow-hidden">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`p-2 rounded-xl text-white ${m.sender === 'user' ? 'bg-indigo-600' : 'bg-slate-800 border border-slate-700'}`}>
                {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-cyan-400" />}
              </div>

              <div className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none space-y-2'
              }`}>
                <p>{m.text}</p>
                {m.action && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded">
                    <CheckCircle2 className="w-3 h-3" /> {m.action}
                  </span>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 animate-pulse">
              <Bot className="w-4 h-4 text-cyan-400" /> Searching RAG vector database & policies...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Employee AI Buddy about VPN, leaves, GitHub, or IT hardware..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading}
            className="p-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl shadow-lg shadow-cyan-600/25 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
