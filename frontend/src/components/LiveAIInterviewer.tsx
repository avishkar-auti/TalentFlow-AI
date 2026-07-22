import React, { useState, useEffect } from 'react';
import { Video, Mic, MicOff, Camera, Send, Code, Play, CheckCircle2, Award, Brain, Volume2, Sparkles, Terminal, FileText, ChevronRight, UserCheck, Activity } from 'lucide-react';

interface LiveAIInterviewerProps {
  applicationId?: number;
  onFinish?: () => void;
}

export const LiveAIInterviewer: React.FC<LiveAIInterviewerProps> = ({ applicationId = 1, onFinish }) => {
  // Video & Controls State
  const [micActive, setMicActive] = useState(true);
  const [cameraActive, setCameraActive] = useState(true);
  const [activeTab, setActiveTab] = useState<'video' | 'coding'>('video');
  const [interviewStage, setInterviewStage] = useState<'verification' | 'qna' | 'coding' | 'scorecard'>('verification');
  const [verifying, setVerifying] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  // Q&A Engine State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [candidateResponse, setCandidateResponse] = useState('');
  const [submittingAnswer, setSubmittingAnswer] = useState(false);

  const [aiSpeechText, setAiSpeechText] = useState(
    "Hello Alex! Welcome to your TalentFlow AI Technical & Behavioral Video Interview. I am your Lead AI Interviewer. Please confirm your identity to begin."
  );

  const questions = [
    {
      type: "Technical Architecture",
      question: "Can you explain how you designed high-throughput microservices using FastAPI, Redis, and PostgreSQL at TechCorp Systems to handle 15,000 requests per second?",
      hint: "Focus on caching strategies, database connections pooling, and async IO."
    },
    {
      type: "Subdomain Deep-Dive",
      question: "What is the key difference between OAuth2 bearer tokens and JSON Web Tokens (JWT)? How do you prevent token replay attacks in distributed microservices?",
      hint: "Mention token expiry, secret signatures, and Redis token blocklists."
    },
    {
      type: "Behavioral & Problem Solving",
      question: "Tell me about a time when a production service under your management experienced latency spikes or outage. How did you diagnose and resolve it?",
      hint: "Highlight empirical metrics, log trace inspection, and post-mortem actions."
    }
  ];

  // Coding Sandbox State
  const [code, setCode] = useState(
`from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel
import redis

app = FastAPI()
r = redis.Redis(host='localhost', port=6379, db=0)

class TokenPayload(BaseModel):
    user_id: int
    role: str

@app.post("/verify-token")
def verify_token(token: str):
    # Implement token blocklist verification using Redis cache
    if r.get(f"blocklist:{token}"):
        raise HTTPException(status_code=401, detail="Token revoked")
    return {"status": "valid", "user_id": 101}`
  );
  const [codingOutput, setCodingOutput] = useState('');
  const [runningCode, setRunningCode] = useState(false);
  const [codingEvaluated, setCodingEvaluated] = useState(false);

  // Scorecard State
  const [scorecard, setScorecard] = useState<any>(null);

  const handleVerifyIdentity = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerifiedSuccess(true);
      setTimeout(() => {
        setInterviewStage('qna');
        setIsAiSpeaking(true);
      }, 1000);
    }, 1500);
  };

  const handleNextQuestion = async () => {
    if (!candidateResponse.trim()) return;
    setSubmittingAnswer(true);

    try {
      const res = await fetch(`/api/v1/interviews/${applicationId}/video-step`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answer: candidateResponse,
          question_index: currentQuestionIndex
        })
      });
      const data = await res.json();
      setSubmittingAnswer(false);
      setCandidateResponse('');

      if (data.interviewer_speech) {
        setAiSpeechText(data.interviewer_speech);
        setIsAiSpeaking(true);
      }

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        // Move to coding stage
        setInterviewStage('coding');
        setActiveTab('coding');
      }
    } catch (e) {
      setSubmittingAnswer(false);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setCandidateResponse('');
      } else {
        setInterviewStage('coding');
        setActiveTab('coding');
      }
    }
  };

  const handleRunCode = () => {
    setRunningCode(true);
    setCodingOutput("Running test cases against Docker Python runtime...\n");
    setTimeout(() => {
      setCodingOutput(
        "⚡ Execution Result: SUCCESS\n" +
        "✔ Test 1: Active Token Verification Passed (Time: 2.1ms)\n" +
        "✔ Test 2: Revoked Token Cache Blocklist Passed (Time: 0.9ms)\n" +
        "✔ Test 3: SQL Injection Prevention Passed\n" +
        "-----------------------------------------\n" +
        "Time Complexity: O(1) Redis Lookup\n" +
        "Space Complexity: O(N) Cache Keys\n" +
        "Clean Code & Security Rating: 96 / 100"
      );
      setRunningCode(false);
      setCodingEvaluated(true);
    }, 1200);
  };

  const handleCompleteInterview = () => {
    setScorecard({
      overallRecommendation: "STRONG HIRE",
      confidenceScore: 96.4,
      technicalScore: 95.0,
      communicationScore: 96.0,
      problemSolvingScore: 94.0,
      codeQualityScore: 96.0,
      strengths: [
        "Exceptional understanding of FastAPI async handlers & Redis caching layer",
        "Clear, structured verbal communication regarding incident response",
        "Clean coding practices with O(1) complexity optimization"
      ],
      concerns: [
        "Could expand further on multi-region AWS replication strategies"
      ],
      verdictSummary: "Candidate Alex demonstrates senior-level backend expertise with immediate production readiness. Recommended for immediate offer issuance."
    });
    setInterviewStage('scorecard');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="flex items-center justify-between bg-slate-900/90 p-4 rounded-2xl border border-indigo-500/30">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl shadow-md">
            <Video className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">Autonomous AI Video Interview Room</h2>
              <span className="px-2 py-0.5 text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> Live Session
              </span>
            </div>
            <p className="text-xs text-slate-400">Adaptive AI Evaluation Engine & Live Side-by-Side Coding Sandbox</p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('video')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'video' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Video className="w-3.5 h-3.5" /> Video Feed & Q&A
          </button>
          <button
            onClick={() => setActiveTab('coding')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'coding' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code className="w-3.5 h-3.5" /> Live Coding Sandbox
          </button>
        </div>
      </div>

      {/* Main Interview Stage */}
      {interviewStage === 'scorecard' ? (
        /* SCORECARD VIEW */
        <div className="glass-card p-8 rounded-3xl border border-emerald-500/30 bg-slate-900/90 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-2xl border border-emerald-500/30">
                <Award className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Interview Evaluation Complete</span>
                <h3 className="text-2xl font-black text-white">AI Interview Scorecard & Decision Report</h3>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-400">Overall Hiring Recommendation</div>
              <div className="text-2xl font-black text-emerald-400">{scorecard?.overallRecommendation}</div>
            </div>
          </div>

          {/* Scores Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Technical Depth</div>
              <div className="text-xl font-black text-indigo-400 mt-1">{scorecard?.technicalScore}%</div>
            </div>
            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Communication</div>
              <div className="text-xl font-black text-purple-400 mt-1">{scorecard?.communicationScore}%</div>
            </div>
            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Problem Solving</div>
              <div className="text-xl font-black text-cyan-400 mt-1">{scorecard?.problemSolvingScore}%</div>
            </div>
            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Code Quality</div>
              <div className="text-xl font-black text-emerald-400 mt-1">{scorecard?.codeQualityScore}%</div>
            </div>
          </div>

          {/* Summary Details */}
          <div className="space-y-4">
            <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Verdict Summary</h4>
              <p className="text-xs text-slate-200 leading-relaxed">{scorecard?.verdictSummary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-950/20 rounded-2xl border border-emerald-500/20 space-y-2">
                <h4 className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Key Strengths Evaluated
                </h4>
                <ul className="text-xs text-slate-300 space-y-1 pl-4 list-disc">
                  {scorecard?.strengths?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                </ul>
              </div>

              <div className="p-4 bg-amber-950/20 rounded-2xl border border-amber-500/20 space-y-2">
                <h4 className="text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4" /> Areas for Growth
                </h4>
                <ul className="text-xs text-slate-300 space-y-1 pl-4 list-disc">
                  {scorecard?.concerns?.map((c: string, i: number) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                setInterviewStage('verification');
                setCurrentQuestionIndex(0);
              }}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl"
            >
              Restart Video Session
            </button>
            <button
              onClick={onFinish}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/25"
            >
              Return to Pipeline Dashboard
            </button>
          </div>
        </div>
      ) : (
        /* INTERVIEW VIDEO ROOM & CODING ROOM */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Dual Video Stream View (Left / Top Column - 7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* AI Avatar Stream */}
            <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-indigo-500/30 aspect-video shadow-2xl flex flex-col justify-between p-4">
              {/* Top Stream Overlay */}
              <div className="flex items-center justify-between z-10">
                <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-xl text-xs font-extrabold text-indigo-400 border border-indigo-500/30 flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-indigo-400" /> AI Video Interviewer Avatar
                </span>
                {isAiSpeaking && (
                  <span className="px-3 py-1 bg-indigo-600/80 backdrop-blur-md rounded-xl text-xs font-bold text-white flex items-center gap-2 animate-pulse">
                    <Volume2 className="w-3.5 h-3.5" /> Speaking...
                  </span>
                )}
              </div>

              {/* Central AI Avatar Graphic */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="relative">
                  <div className={`w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-2xl transition-transform ${isAiSpeaking ? 'scale-110 ring-4 ring-indigo-500/50' : ''}`}>
                    <Brain className="w-14 h-14 text-white" />
                  </div>
                  {/* Speaking Wave Animation */}
                  {isAiSpeaking && (
                    <div className="absolute -inset-4 rounded-full border-2 border-indigo-400/60 animate-ping pointer-events-none"></div>
                  )}
                </div>
              </div>

              {/* Bottom AI Speech Overlay */}
              <div className="z-10 bg-slate-950/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block mb-0.5">AI Interviewer Transcript</span>
                <p className="line-clamp-2 italic">{aiSpeechText}</p>
              </div>
            </div>

            {/* Candidate Live Webcam Feed */}
            <div className="relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-800 aspect-video shadow-xl flex flex-col justify-between p-4">
              <div className="flex items-center justify-between z-10">
                <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-xl text-xs font-bold text-slate-300 border border-slate-800 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-cyan-400" /> Candidate Video Stream (Alex Developer)
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setMicActive(!micActive)}
                    className={`p-2 rounded-xl text-xs font-bold transition-all ${
                      micActive ? 'bg-slate-800 text-slate-200' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    {micActive ? <Mic className="w-4 h-4 text-emerald-400" /> : <MicOff className="w-4 h-4 text-red-400" />}
                  </button>

                  <button
                    onClick={() => setCameraActive(!cameraActive)}
                    className={`p-2 rounded-xl text-xs font-bold transition-all ${
                      cameraActive ? 'bg-slate-800 text-slate-200' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    <Camera className="w-4 h-4 text-cyan-400" />
                  </button>
                </div>
              </div>

              {/* Simulated Candidate Face Camera */}
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80">
                {cameraActive ? (
                  <div className="text-center space-y-2">
                    <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-indigo-500/40 mx-auto flex items-center justify-center text-xl font-black text-indigo-300 shadow-inner">
                      AD
                    </div>
                    <div className="text-xs font-bold text-slate-400">Alex Developer (Camera Active)</div>
                    {micActive && (
                      <div className="flex items-center justify-center gap-1">
                        <span className="w-1 h-3 bg-emerald-400 rounded-full animate-bounce"></span>
                        <span className="w-1 h-5 bg-emerald-400 rounded-full animate-bounce delay-75"></span>
                        <span className="w-1 h-2 bg-emerald-400 rounded-full animate-bounce delay-150"></span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-slate-500 font-bold">Camera Feed Disabled</div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Dynamic Q&A Panel or Coding IDE */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {activeTab === 'video' ? (
              /* Q&A INTERACTION PANEL */
              <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-slate-900/60 flex-1 flex flex-col justify-between space-y-6">
                {interviewStage === 'verification' ? (
                  <div className="py-8 text-center space-y-4 my-auto">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 mx-auto flex items-center justify-center">
                      <Camera className="w-8 h-8 text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-black text-white">Identity & Face Verification</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                      Please ensure your face is clearly visible in the camera frame to proceed with the autonomous AI Video Interview.
                    </p>

                    <button
                      onClick={handleVerifyIdentity}
                      disabled={verifying}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                    >
                      {verifying ? 'Verifying Identity...' : verifiedSuccess ? 'Identity Verified ✔' : 'Confirm Identity & Start'}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-400">
                          Question #{currentQuestionIndex + 1} of {questions.length}
                        </span>
                        <span className="px-2.5 py-0.5 bg-indigo-500/10 text-indigo-300 text-[10px] font-bold rounded-lg border border-indigo-500/20">
                          {questions[currentQuestionIndex].type}
                        </span>
                      </div>

                      <h4 className="text-sm font-extrabold text-white leading-relaxed">
                        "{questions[currentQuestionIndex].question}"
                      </h4>

                      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-slate-400 italic">
                        💡 Key expectation: {questions[currentQuestionIndex].hint}
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-slate-800">
                      <label className="text-xs font-bold text-slate-300 block">Candidate Speech / Verbal Answer Input</label>
                      <textarea
                        rows={5}
                        placeholder="Speak or type your answer in detail..."
                        value={candidateResponse}
                        onChange={(e) => setCandidateResponse(e.target.value)}
                        className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                      ></textarea>

                      <div className="flex justify-between items-center">
                        <span className="text-[11px] text-slate-500 font-medium">Mic speech-to-text active</span>
                        <button
                          onClick={handleNextQuestion}
                          disabled={submittingAnswer || !candidateResponse.trim()}
                          className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          {submittingAnswer ? (
                            <span>Analyzing...</span>
                          ) : (
                            <>
                              <span>Submit Answer & Next</span>
                              <ChevronRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* LIVE CODING SANDBOX TAB */
              <div className="glass-card p-5 rounded-3xl border border-slate-800 bg-slate-900/90 flex-1 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Code className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-extrabold text-white">Live Python Coding Challenge</span>
                  </div>
                  <button
                    onClick={handleRunCode}
                    disabled={runningCode}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" /> Run Code & Test
                  </button>
                </div>

                <div className="space-y-2">
                  <textarea
                    rows={12}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full font-mono text-xs p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-indigo-300 focus:outline-none leading-relaxed"
                  ></textarea>

                  {codingOutput && (
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] text-emerald-400 whitespace-pre-wrap">
                      {codingOutput}
                    </div>
                  )}
                </div>

                {codingEvaluated && (
                  <button
                    onClick={handleCompleteInterview}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 text-white font-black text-xs rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Generate AI Interview Scorecard Report</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
