# TalentFlow AI — Enterprise Multi-Agent Recruitment Operating System

> **TalentFlow AI** is a production-grade enterprise recruitment and HR operating system designed to match top software platforms like **Workday**, **Greenhouse**, **Lever**, **Ashby**, and **SAP SuccessFactors**.
>
> It features a human-first business workflow interface, a dedicated **Candidate Portal**, an interactive **Autonomous AI Video Interviewer** with live side-by-side coding IDE, an interactive **Drag-and-Drop Candidate Kanban Pipeline**, **Offer Management**, **KYC & Background Verification**, and an **Employee AI Support Buddy**.

---

## ✨ Enterprise UX Philosophy

The system is engineered around **business actions**, not AI technical terminology:

| Traditional AI Demo Labels | TalentFlow AI Business Terminology |
| :--- | :--- |
| `Resume Parsing Agent` | **Resume Analyzed & Structured** |
| `ATS Agent` | **Skills & Experience Match Score (96%)** |
| `Sub-domain Expert Agent` | **Domain Specialization Verified** |
| `Interview AI Agent` | **Autonomous AI Video Interview** |
| `Decision Agent` | **Hiring Verdict & Executive Summary** |
| `KYC Agent` | **PAN / Passport Identity Compliance Check** |
| `Onboarding Agent` | **IT Equipment & Access Provisioning** |

---

## 🚀 Core Features & Modules

### 1. 🎙️ Candidate Portal & Autonomous AI Video Interviewer
- **Public Career Portal**: Browse open positions by department, required skills, and experience range. Submit applications directly with instant resume parsing.
- **Dual Stream AI Video Interview Room**:
  - **Live AI Video Avatar**: Audio speech synthesis and real-time conversation feedback.
  - **Candidate Webcam Stream**: Simulated face camera with real-time microphone audio wave visualizer.
  - **Identity Verification Scanner**: Face and ID compliance scan before interview start.
  - **Dynamic Q&A Engine**: Adaptive technical, architectural, and behavioral questions powered by Groq LLM API.
  - **Side-by-Side Coding IDE**: Embedded live Python execution sandbox with runtime metrics, security checks, and code quality scoring.
  - **Instant Scorecard Report**: Automated generation of Technical Depth, Communication, Problem Solving, Code Quality scores, Key Strengths, and Overall Hiring Verdict.

### 2. 📊 Recruiter Pipeline Kanban Board
- Interactive drag-and-drop candidate management across 9 business stages:
  1. `Applied`
  2. `Screen Candidates`
  3. `Recruiter Review`
  4. `Interview Scheduled`
  5. `AI Interview Complete`
  6. `Hiring Manager Review`
  7. `Ready for Offer`
  8. `KYC & BGV Check`
  9. `Employee Onboarded`

### 3. 👤 Candidate Profile & Match Analysis
- Structured resume data view, skill fit radar, detected subdomains (distinguishing *Backend API Developers* from *Machine Learning Engineers*), and natural language executive verdict summaries.
- One-click HR Approval / Rejection buttons with safeguard controls.

### 4. 📄 Offer Management & KYC/BGV Compliance
- Offer letter generator with compensation input, target joining date, digital signature preview, and PDF document generation.
- Identity OCR check (PAN / Passport) and Background Verification audit logging.

### 5. 🤖 Employee Portal & Autonomous AI Buddy
- Onboarding checklist (MacBook Pro shipping, VPN key configuration, GitHub & Jira access).
- 24/7 interactive AI Employee Buddy for leave requests, password resets, hardware requests, and HR policy queries with automatic ticket creation.

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Glassmorphic UI Design System.
- **Backend**: FastAPI (Python), SQLAlchemy, SQLite / PostgreSQL.
- **AI & LLM Engine**: Groq LLM API (`llama-3.3-70b-versatile`), Multi-Agent Graph Orchestrator.
- **Authentication & Security**: RBAC, JWT, Audit Logging.

---

## 💻 Local Setup & Installation

### Prerequisites
- Node.js 18+
- Python 3.10+

### 1. Backend Server Setup
```bash
cd backend
python -m venv venv

# On Windows:
.\venv\Scripts\activate

# Install dependencies:
pip install -r requirements.txt

# Seed database with sample jobs and candidates:
python -m app.seed

# Start FastAPI dev server:
uvicorn app.main:app --reload --port 8000
```
Backend API Documentation will be accessible at `http://localhost:8000/docs`.

### 2. Frontend Application Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📤 How to Push Code to GitHub

Follow these steps in your terminal to initialize and push this project to your GitHub repository:

### Step 1: Initialize Git Repository (if not already done)
```bash
git init
git add .
git commit -m "feat: initial commit of TalentFlow AI Enterprise Recruitment OS"
```

### Step 2: Create a New GitHub Repository
1. Go to [GitHub New Repository](https://github.com/new).
2. Repository name: `TalentFlow-AI`
3. Description: `Enterprise Multi-Agent Recruitment Operating System with AI Video Interviewer & Kanban Pipeline`
4. Set visibility to **Public** or **Private** and click **Create repository**.

### Step 3: Link Remote and Push Code
Replace `<YOUR_GITHUB_USERNAME>` with your actual GitHub username:

```bash
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/TalentFlow-AI.git
git push -u origin main
```

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for details.
