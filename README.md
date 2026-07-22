# TalentFlow-AI — Production Ready 20-Agent Autonomous Recruitment & HR Platform

`TalentFlow-AI` is a next-generation autonomous multi-agent recruitment, interviewing, onboarding, and employee lifecycle management system powered by **FastAPI**, **SQLAlchemy**, **React**, **TypeScript**, **Tailwind CSS**, and **Groq LLM Reasoning** (`llama-3.3-70b-versatile`).

---

## 🌟 Key Features & Highlights

- **20 Specialized Autonomous Agents**:
  - **Agent 1 — Job Understanding Agent**: Extracts skills, experience requirements, sub-domain embeddings.
  - **Agent 2 — Job Posting Agent**: Automated job syndication across LinkedIn, Naukri, Indeed, and Career Portal.
  - **Agent 3 — Resume Collection Agent**: Ingests resume files and logs audit trails in database.
  - **Agent 4 — Resume Parsing Agent**: Converts resume text into structured JSON schemas.
  - **Agent 5 — ATS Matching Agent**: Calculates skill overlap percentage & missing criteria score.
  - **Agent 6 — Sub-domain Expert Agent ★**: Deep LLM domain reasoning to distinguish *Backend API Developers* from *Machine Learning Engineers* (preventing false skill matches even if both use Python).
  - **Agent 7 — Experience Validation Agent**: Validates years of experience, cloud scale, and architecture exposure.
  - **Agent 8 — Project Verification Agent**: Assesses project authenticity, complexity, and tech stack consistency.
  - **Agent 9 — Ranking Agent**: Aggregates multi-modal scores into an overall candidate score (0–100).
  - **Agent 10 — Interview Scheduler Agent**: Finds open interviewer slots and dispatches Google Meet/Teams invites.
  - **Agent 11 — Interview AI Agent**: Generates candidate-tailored technical questions based on parsed tech stack.
  - **Agent 12 — Coding Interview Agent**: Evaluates live coding submissions for correctness, time complexity, and clean code.
  - **Agent 13 — Behavioral Agent**: Evaluates leadership, ownership, conflict resolution, and culture fit.
  - **Agent 14 — Decision Agent**: Synthesizes end-to-end evaluation metrics into an executive verdict (HIRE / HOLD / REJECT).
  - **Agent 15 — Offer Agent**: Generates formal offer letter with salary breakdown and benefits.
  - **Agent 16 — KYC Agent**: Processes PAN, Passport, and degree documents via OCR.
  - **Agent 17 — Background Verification Agent**: Executes background checks across employment and education records.
  - **Agent 18 — Onboarding Agent**: Generates IT hardware shipping and workspace setup checklists.
  - **Agent 19 — Access Management Agent**: Auto-provisions fine-grained RBAC access for GitHub, AWS, Jira, and databases.
  - **Agent 20 — Employee AI Buddy Agent**: Post-onboarding 24/7 RAG assistant for employee HR & IT queries.

- **Human-in-the-Loop Safeguard**:
  AI never hires automatically. HR sees the AI Recommendation (e.g. `HIRE - 94% Confidence`) with detailed reasoning and clicks **Approve** or **Reject**.

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Backend Setup
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate # On Windows
pip install -r requirements.txt
python -m app.seed
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📄 License
MIT License. Created for TalentFlow-AI.
