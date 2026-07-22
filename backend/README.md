# TalentFlow AI — Backend Architecture & Multi-Agent Execution Flow

This document provides a comprehensive deep-dive into the backend architecture, multi-agent graph orchestrator, database schemas, and REST API endpoints of **TalentFlow AI**.

---

## 🏗️ Backend System Overview

The backend is built with **FastAPI**, **SQLAlchemy**, **Pydantic**, and **Groq LLM API** (`llama-3.3-70b-versatile`).

While internal execution uses a specialized 20-Agent Graph, all external APIs present **human-first business workflows** (Workday / Lever / Ashby style) so end users see clean status actions (**"Screen Candidates"**, **"Match Analysis Complete"**, **"Interview in Progress"**, **"Ready for Offer"**, **"KYC Compliance"**, **"Employee Onboarded"**).

```
 ┌─────────────────────────────────────────────────────────────────────────────┐
 │                           FastAPI REST Controllers                          │
 └──────────────────────────────────────┬──────────────────────────────────────┘
                                        │
                         ┌──────────────▼──────────────┐
                         │   Agent Graph Orchestrator  │
                         └──────────────┬──────────────┘
                                        │
 ┌──────────────────────────────────────▼──────────────────────────────────────┐
 │                      20 Autonomous Domain Agents                            │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ [Phase 1: Job & Resume]     Agent 1 (Job Analysis) ➔ Agent 2 (Posting)       │
 │                             Agent 3 (Collection)   ➔ Agent 4 (Parsing)       │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ [Phase 2: Deep Screening]   Agent 5 (ATS Match)    ➔ Agent 6 (Subdomain)     │
 │                             Agent 7 (Experience)   ➔ Agent 8 (Project Eval)  │
 │                             Agent 9 (Candidate Ranking)                     │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ [Phase 3: AI Video Room]    Agent 10 (Scheduler)   ➔ Agent 11 (Video Q&A)    │
 │                             Agent 12 (Coding IDE)  ➔ Agent 13 (Behavioral)   │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ [Phase 4: Decision & Offer] Agent 14 (Verdict Engine + HR Approval)         │
 │                             Agent 15 (Offer Letter)➔ Agent 16 (KYC Scan)    │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ [Phase 5: Onboarding & RAG] Agent 17 (BGV Check)   ➔ Agent 18 (Onboarding)  │
 │                             Agent 19 (Access RBAC) ➔ Agent 20 (AI Buddy)    │
 └─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🧠 The 20-Agent Graph Workflow

```mermaid
graph TD
    A[HR Creates Job] --> B[Agent 1: Job Understanding]
    B --> C[Agent 2: Multi-Platform Job Posting]
    C --> D[Candidate Applies]
    D --> E[Agent 3: Resume Collection]
    E --> F[Agent 4: Resume Parsing & JSON Extraction]
    F --> G[Agent 5: ATS Keyword Match]
    G --> H[Agent 6: Subdomain Expert LLM Reasoning]
    H -- Subdomain Mismatch --> I[Filter: Subdomain Reject]
    H -- Subdomain Match --> J[Agent 7: Experience Validation]
    J --> K[Agent 8: Project Complexity Check]
    K --> L[Agent 9: Ranking Agent 0-100]
    L --> M[Agent 10: Interview Scheduler]
    M --> N[Agent 11: AI Video Interviewer]
    N --> O[Agent 12: Live Coding IDE Evaluator]
    O --> P[Agent 13: Behavioral & Culture Fit Agent]
    P --> Q[Agent 14: Decision Agent - Hiring Recommendation]
    Q --> R{HR Approval}
    R -- Approved --> S[Agent 15: Offer Letter Generation]
    S --> T[Agent 16: KYC Identity OCR Scan]
    T --> U[Agent 17: Background Verification - BGV]
    U --> V[Agent 18: Onboarding Checklist Generation]
    V --> W[Agent 19: RBAC Access Management]
    W --> X[Agent 20: 24/7 Employee AI Support Buddy]
```

### 1. Phase 1: Job Understanding & Candidate Application
- **Agent 1 — Job Understanding Agent**: Analyzes job title, mandatory skills, preferred skills, and experience constraints. Converts JD text into vector representations and structured requirements.
- **Agent 2 — Job Posting Agent**: Syndicates job postings to LinkedIn, Naukri, Indeed, and Company Career Portals via mock/external web APIs.
- **Agent 3 — Resume Collection Agent**: Receives applicant files or text submissions, creates Candidate & Application records in database.
- **Agent 4 — Resume Parsing Agent**: Converts raw resume text into structured JSON schemas (skills, work history timeline, education, project descriptions, GitHub, LinkedIn).

### 2. Phase 2: Deep Screening & LLM Domain Reasoning
- **Agent 5 — ATS Matching Agent**: Calculates weighted skill overlap percentage and identifies missing mandatory requirements.
- **Agent 6 — Subdomain Expert Agent ★ (Flagship Reasoning)**:
  - Solves the classic ATS failure where candidates with matching keywords (e.g. `Python`) get incorrectly shortlisted.
  - Applies deep LLM reasoning: If candidate's primary domain is *Machine Learning* (PyTorch, TensorFlow, Pandas) but role requires *Backend API Development* (FastAPI, PostgreSQL, Redis), Agent 6 marks `subdomain_passed = False` and rejects candidate with clear reasoning.
- **Agent 7 — Experience Validation Agent**: Audits years of experience, scale of previous systems (requests/sec), and cloud exposure.
- **Agent 8 — Project Verification Agent**: Assesses project complexity, architecture stack consistency, and GitHub repository metrics.
- **Agent 9 — Ranking Agent**: Combines ATS score, subdomain match, experience rating, and project complexity into a composite **Ranking Score (0–100)**.

### 3. Phase 3: Autonomous AI Video Interviewer & Live Coding IDE
- **Agent 10 — Interview Scheduler Agent**: Generates calendar slots and virtual video room links.
- **Agent 11 — Interview AI Agent**: Conducts live dynamic Q&A using Groq LLM API. Generates spoken avatar transcript, technical depth questions, and adaptive follow-ups based on candidate's previous response.
- **Agent 12 — Coding Interview Agent**: Evaluates live code executed in the embedded Python IDE for correctness, time complexity $O(1)$, space complexity, and clean code principles.
- **Agent 13 — Behavioral Agent**: Analyzes candidate answers for ownership, leadership, conflict resolution, and team communication.

### 4. Phase 4: Executive Decision, Offer & Compliance
- **Agent 14 — Decision Agent**: Formulates a complete hiring verdict (`STRONG HIRE` / `HIRE` / `HOLD` / `REJECT`) with confidence %, key strengths, and growth areas.
  - *Human-in-the-Loop*: Routes recommendation to HR for explicit approval/rejection.
- **Agent 15 — Offer Agent**: Constructs official employment offer letters with base salary, joining date, benefits checklist, and digital signature tokens.
- **Agent 16 — KYC Agent**: Processes identity documents (PAN Card, Passport, Driver's License) via OCR to flag mismatches or fraud indicators.
- **Agent 17 — Background Verification (BGV) Agent**: Audits prior employment records, degree verification, and reference checks.

### 5. Phase 5: Onboarding & Post-Join AI Support
- **Agent 18 — Onboarding Agent**: Creates automated IT provisioning checklists (MacBook shipping, email creation, VPN keys).
- **Agent 19 — Access Management Agent**: Auto-provisions fine-grained RBAC permissions across GitHub, AWS, Jira, Slack, and Databases.
- **Agent 20 — Employee AI Buddy Agent**: 24/7 RAG assistant for onboarded employees to submit leave requests, request software access, or query HR policies.

---

## 🗄️ Relational Database Schema (SQLAlchemy)

```
   ┌──────────────┐         ┌─────────────────┐         ┌─────────────────┐
   │    Job       │◄───────┤   Application   ├────────►│    Candidate    │
   └──────────────┘         └────────┬────────┘         └────────┬────────┘
                                     │                           │
         ┌───────────────────────────┼───────────────────────────┼───────────────────────────┐
         │                           │                           │                           │
┌────────▼────────┐         ┌────────▼────────┐         ┌────────▼────────┐         ┌────────▼────────┐
│    Resume       │         │   Interview     │         │     Offer       │         │  Onboarding     │
└─────────────────┘         └─────────────────┘         └─────────────────┘         └─────────────────┘
```

### Table Definitions:

1. **`jobs`**:
   - `id`: Integer Primary Key
   - `title`: String
   - `department`: String
   - `experience_min`, `experience_max`: Integer
   - `mandatory_skills`, `good_to_have_skills`, `sub_domains`: JSON
   - `description`: Text
   - `status`: String (`active`, `filled`, `closed`)

2. **`candidates`**:
   - `id`: Integer Primary Key
   - `full_name`, `email`, `phone`, `current_company`: String
   - `total_experience_years`: Float
   - `github_url`, `linkedin_url`: String

3. **`applications`**:
   - `id`: Integer Primary Key
   - `job_id`, `candidate_id`: Foreign Keys
   - `ats_score`, `ranking_score`: Float
   - `detected_subdomain`: String
   - `subdomain_passed`: Boolean
   - `decision_recommendation`: String (`HIRE`, `HOLD`, `REJECT`)
   - `decision_reasoning`: Text
   - `hr_approved`: Boolean
   - `current_stage`: String (`applied`, `screening`, `interview_scheduled`, `offer_sent`, `onboarded`)

4. **`interviews`**:
   - `id`: Integer Primary Key
   - `application_id`: Foreign Key
   - `scheduled_time`, `meet_link`: String
   - `technical_questions`, `coding_challenge`: JSON
   - `coding_submission`: Text
   - `coding_score`, `overall_interview_score`: Float
   - `status`: String (`scheduled`, `completed`)

5. **`offers`**:
   - `id`: Integer Primary Key
   - `application_id`: Foreign Key
   - `base_salary`, `joining_date`: String
   - `benefits`: JSON
   - `status`: String (`generated`, `sent`, `accepted`)

6. **`agent_runs`**:
   - `id`: Integer Primary Key
   - `application_id`: Foreign Key
   - `agent_number`: Integer (1 to 20)
   - `agent_name`: String
   - `log_thought`: Text
   - `output_data`: JSON

---

## 📡 REST API Endpoint Specifications

### 1. Candidate Direct Application
- **`POST /api/v1/applications/apply`**
- **Request Body**:
  ```json
  {
    "job_id": 1,
    "full_name": "Sarah Jenkins",
    "email": "sarah@example.com",
    "phone": "+1 (555) 234-5678",
    "current_company": "TechCorp",
    "total_experience_years": 4.5,
    "github_url": "https://github.com/sarah-dev",
    "linkedin_url": "https://linkedin.com/in/sarah-dev",
    "resume_text": "Experienced Python Backend Engineer specializing in FastAPI..."
  }
  ```
- **Response**:
  ```json
  {
    "message": "Candidate application submitted successfully and processed.",
    "application_id": 3,
    "candidate_id": 3
  }
  ```

### 2. Autonomous AI Video Interview Dynamic Dialogue
- **`POST /api/v1/interviews/{interview_id}/video-step`**
- **Request Body**:
  ```json
  {
    "answer": "We implemented Redis caching with 5-minute TTL to reduce database query load.",
    "question_index": 0
  }
  ```
- **Response**:
  ```json
  {
    "interviewer_speech": "Excellent explanation regarding Redis cache invalidation strategies.",
    "technical_score": 94.0,
    "communication_score": 96.0,
    "followup_question": "How do you handle zero-downtime database schema migrations?",
    "recommended_difficulty": "hard"
  }
  ```

### 3. Stage Transition (Kanban Board)
- **`POST /api/v1/applications/{app_id}/update-stage`**
- **Request Body**:
  ```json
  { "stage": "offer_sent" }
  ```

### 4. HR Approval Decision
- **`POST /api/v1/applications/{app_id}/hr-decision`**
- **Request Body**:
  ```json
  {
    "approved": true,
    "notes": "Strong candidate performance in AI video interview and live coding."
  }
  ```

---

## 🔒 Security & Quality Controls

1. **Structured Outputs & Schema Validation**: Pydantic models validate LLM JSON payloads before writing to database.
2. **Environment Variable Secret Management**: Credentials and API Keys are securely managed via `.env` files.
3. **Audit Trail**: Every execution of Agents 1–20 is logged in `agent_runs` table with exact timestamps and thought outputs.
