const API_BASE = '/api/v1';

export async function fetchJobs() {
  try {
    const res = await fetch(`${API_BASE}/jobs`);
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Using local fallback jobs data:", e);
  }
  return [
    {
      id: 1,
      title: "Python Developer",
      department: "Engineering",
      experience_min: 3,
      experience_max: 5,
      mandatory_skills: ["Python", "FastAPI", "PostgreSQL"],
      good_to_have_skills: ["Redis", "Docker", "AWS"],
      sub_domains: ["Backend API Development", "Microservices", "REST APIs"],
      status: "active",
      posted_platforms: ["LinkedIn", "Naukri", "Indeed", "Company Career Portal"]
    }
  ];
}

export async function fetchApplications() {
  try {
    const res = await fetch(`${API_BASE}/applications`);
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Using local fallback applications data:", e);
  }
  return [
    {
      id: 1,
      job_title: "Python Developer",
      candidate_name: "Alex Backend Developer",
      candidate_email: "alex.backend@talentflow.ai",
      ats_score: 92.0,
      subdomain_passed: true,
      detected_subdomain: "Backend API Developer",
      ranking_score: 96.4,
      decision_recommendation: "HIRE",
      hr_approved: null, // Pending HR Click
      current_stage: "hr_approval_pending"
    },
    {
      id: 2,
      job_title: "Python Developer",
      candidate_name: "Marcus Machine Learning Dev",
      candidate_email: "marcus.ml@talentflow.ai",
      ats_score: 65.0,
      subdomain_passed: false,
      detected_subdomain: "Machine Learning Engineer",
      ranking_score: 38.5,
      decision_recommendation: "REJECT",
      hr_approved: false,
      current_stage: "rejected_subdomain"
    }
  ];
}

export async function fetchApplicationDetails(id: number) {
  try {
    const res = await fetch(`${API_BASE}/applications/${id}`);
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn(`Using fallback details for app ${id}:`, e);
  }
  
  if (id === 2) {
    return {
      application: {
        id: 2,
        job: { title: "Python Developer", description: "Backend FastAPI Developer 3-5 Yrs" },
        candidate: { full_name: "Marcus Machine Learning Dev", email: "marcus.ml@talentflow.ai" },
        ats_score: 65.0,
        subdomain_passed: false,
        detected_subdomain: "Machine Learning Engineer",
        ranking_score: 38.5,
        decision_recommendation: "REJECT",
        decision_reasoning: "Subdomain mismatch: Candidate primary stack is Machine Learning (TensorFlow, PyTorch, Pandas) rather than Backend API Development (FastAPI, SQL). Disqualified by Agent 6.",
        hr_approved: false,
        current_stage: "rejected_subdomain"
      },
      agent_runs: getFallbackAgentRunsForApp2()
    };
  }

  return {
    application: {
      id: 1,
      job: { title: "Python Developer", description: "Backend FastAPI Developer 3-5 Yrs" },
      candidate: { full_name: "Alex Backend Developer", email: "alex.backend@talentflow.ai", github_url: "https://github.com/alex-backend-dev" },
      ats_score: 92.0,
      subdomain_passed: true,
      detected_subdomain: "Backend API Developer",
      ranking_score: 96.4,
      decision_recommendation: "HIRE",
      decision_reasoning: "Strong backend knowledge, Excellent FastAPI, Good SQL, Weak AWS.",
      hr_approved: null,
      current_stage: "hr_approval_pending"
    },
    agent_runs: getFallbackAgentRunsForApp1()
  };
}

export async function submitHRDecision(appId: number, approved: boolean, notes: string) {
  try {
    const res = await fetch(`${API_BASE}/applications/${appId}/hr-decision`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved, notes })
    });
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Fallback HR decision recorded");
  }
  return { message: "HR Decision recorded locally", appId, approved };
}

export async function askAIBuddy(query: string, employeeName: string) {
  try {
    const res = await fetch(`${API_BASE}/ai-buddy/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, employee_name: employeeName })
    });
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn("Fallback AI Buddy chat response");
  }
  return {
    answer: `Regarding your query "${query}": You can access VPN via https://vpn.talentflow.ai using your SSO credentials. For leave requests, visit the HR portal (24 annual paid leaves).`,
    action_taken: "RAG Knowledge Base Answered",
    ticket_created: false
  };
}

function getFallbackAgentRunsForApp1() {
  return [
    { agent_number: 1, agent_name: "Job Understanding Agent", status: "success", log_thought: "Extracted role Python Developer, mandatory skills [Python, FastAPI, PostgreSQL] and sub-domain Backend API Dev.", output_data: { role: "Python Developer", mandatory_skills: ["Python", "FastAPI", "PostgreSQL"], sub_domain: "Backend API Development" } },
    { agent_number: 2, agent_name: "Job Posting Agent", status: "success", log_thought: "Syndicated job across LinkedIn, Naukri, Indeed, and Company Portal.", output_data: { syndicated_platforms: ["LinkedIn", "Naukri", "Indeed", "Career Portal"] } },
    { agent_number: 3, agent_name: "Resume Collection Agent", status: "success", log_thought: "Stored raw document alex_backend_resume.pdf in PostgreSQL database.", output_data: { storage_status: "STORED" } },
    { agent_number: 4, agent_name: "Resume Parsing Agent", status: "success", log_thought: "Parsed skills [Python, FastAPI, PostgreSQL, Redis, Docker, Git, AWS], 4 years experience.", output_data: { skills: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "Git", "AWS"], experience_years: 4 } },
    { agent_number: 5, agent_name: "ATS Matching Agent", status: "success", log_thought: "Calculated keyword & semantic ATS match score: 92.0%.", output_data: { ats_score: 92.0, matched_skills: ["Python ✔", "FastAPI ✔", "PostgreSQL ✔", "Docker ✔", "AWS ✔"], missing_skills: ["Redis ✖"] } },
    { agent_number: 6, agent_name: "Sub-domain Expert Agent", status: "success", log_thought: "LLM Reasoning Concludes: Candidate is true Backend API Developer. Domain match confirmed.", output_data: { proceed: true, detected_subdomain: "Backend API Developer", domain_alignment_score: 96.0, reasoning: "Candidate possesses strong FastAPI, REST APIs, JWT, SQLAlchemy, Celery skills matching Backend API Development." } },
    { agent_number: 7, agent_name: "Experience Validation Agent", status: "success", log_thought: "Validated 4.0 years experience against 3-5 years requirement. Microservices & cloud experience verified.", output_data: { experience_score: 90.0, years_validated: 4.0 } },
    { agent_number: 8, agent_name: "Project Verification Agent", status: "success", log_thought: "Verified E-Commerce Microservices project complexity.", output_data: { project_score: 94.0, complexity_level: "High" } },
    { agent_number: 9, agent_name: "Ranking Agent", status: "success", log_thought: "Synthesized multi-modal agent outputs. Final Overall Score: 96.4.", output_data: { overall_score: 96.4, rank_tier: "Top 5% (Tier 1)" } },
    { agent_number: 10, agent_name: "Interview Scheduler Agent", status: "success", log_thought: "Scheduled Google Meet call with Senior Tech Lead Sarah Connor.", output_data: { scheduled_time: "2026-07-25 14:00 UTC", meet_link: "https://meet.google.com/xyz-tf-2026" } },
    { agent_number: 11, agent_name: "Interview AI Agent", status: "success", log_thought: "Generated tailored technical questions for FastAPI, JWT, Redis, PostgreSQL.", output_data: { questions: [{ id: 1, topic: "FastAPI", question: "Explain dependency injection in FastAPI?" }, { id: 2, topic: "JWT", question: "How does JWT authentication work?" }] } },
    { agent_number: 12, agent_name: "Coding Interview Agent", status: "success", log_thought: "Evaluated Python sliding-window rate limiter code submission.", output_data: { coding_score: 94.0, time_complexity: "O(1) amortized" } },
    { agent_number: 13, agent_name: "Behavioral Agent", status: "success", log_thought: "Evaluated conflict resolution & team communication.", output_data: { overall_behavioral_score: 94.2 } },
    { agent_number: 14, agent_name: "Decision Agent", status: "success", log_thought: "Formulated final executive recommendation: HIRE (Confidence 94%). Awaiting HR approval.", output_data: { recommendation: "HIRE", confidence: 94.0, strengths: ["Strong backend knowledge", "Excellent FastAPI", "Good SQL"], weaknesses: ["Weak AWS"], hr_approval_status: "PENDING_HR_CLICK" } },
    { agent_number: 15, agent_name: "Offer Agent", status: "success", log_thought: "Generated offer payload ($135,000 / yr + $10k bonus).", output_data: { base_salary: "$135,000 / year", joining_date: "2026-08-15" } },
    { agent_number: 16, agent_name: "KYC Agent", status: "success", log_thought: "OCR verified PAN & Passport document authenticity.", output_data: { kyc_status: "VERIFIED_PASSED" } },
    { agent_number: 17, agent_name: "Background Verification Agent", status: "success", log_thought: "Employment & university credentials cleared.", output_data: { overall_bgv_status: "CLEARED_GREEN" } },
    { agent_number: 18, agent_name: "Onboarding Agent", status: "success", log_thought: "Provisioned MacBook Pro, Email, and Slack access checklist.", output_data: { completion_percentage: 85.0 } },
    { agent_number: 19, agent_name: "Access Management Agent", status: "success", log_thought: "Auto-approved GitHub Write access and AWS Dev IAM role.", output_data: { total_approved: 5 } },
    { agent_number: 20, agent_name: "Employee AI Buddy Agent", status: "success", log_thought: "Initial RAG greeting setup for Alex Developer.", output_data: { status: "ACTIVE_HELPFUL_BUDDY" } }
  ];
}

function getFallbackAgentRunsForApp2() {
  return [
    { agent_number: 1, agent_name: "Job Understanding Agent", status: "success", log_thought: "Extracted role Python Developer, sub-domain Backend API Dev.", output_data: { role: "Python Developer", sub_domain: "Backend API Development" } },
    { agent_number: 2, agent_name: "Job Posting Agent", status: "success", log_thought: "Published opening.", output_data: { status: "active" } },
    { agent_number: 3, agent_name: "Resume Collection Agent", status: "success", log_thought: "Ingested marcus_ml_resume.pdf.", output_data: { storage_status: "STORED" } },
    { agent_number: 4, agent_name: "Resume Parsing Agent", status: "success", log_thought: "Parsed skills: PyTorch, TensorFlow, Pandas, Scikit-Learn.", output_data: { skills: ["Python", "TensorFlow", "Pandas", "PyTorch", "Scikit Learn"], experience_years: 4 } },
    { agent_number: 5, agent_name: "ATS Matching Agent", status: "success", log_thought: "Keywords match 65.0%. Missing FastAPI & PostgreSQL.", output_data: { ats_score: 65.0 } },
    { agent_number: 6, agent_name: "Sub-domain Expert Agent", status: "failed", log_thought: "CRITICAL: LLM Reasoning concludes Candidate is Machine Learning Engineer (PyTorch/TensorFlow). Domain mismatch against required Backend API Dev. Halting technical pipeline.", output_data: { proceed: false, detected_subdomain: "Machine Learning Engineer", domain_alignment_score: 35.0, reasoning: "Candidate profile is concentrated in Machine Learning / Data Science. Although both use Python, candidate lacks Backend API architecture experience. Disqualified." } },
    { agent_number: 14, agent_name: "Decision Agent", status: "success", log_thought: "Final Verdict: REJECT due to Agent 6 Subdomain Mismatch.", output_data: { recommendation: "REJECT", confidence: 98.0, reasoning: "Domain Mismatch: Candidate is an ML Engineer, not a Backend API Developer." } }
  ];
}
