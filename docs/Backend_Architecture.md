# TalentFlow AI — Backend Architecture & Multi-Agent Workflow Specification

This document provides detailed technical specifications for the backend architecture, multi-agent orchestration graph, database entity relationships, and API contracts of **TalentFlow AI**.

---

## 🏛️ System Architecture Overview

```
                      ┌─────────────────────────────────────────┐
                      │          React + TypeScript UI          │
                      │  (Candidate Portal, Kanban, AI Video)  │
                      └────────────────────┬────────────────────┘
                                           │
                                     REST API / JSON
                                           │
                      ┌────────────────────▼────────────────────┐
                      │          FastAPI Web Service            │
                      └────────────────────┬────────────────────┘
                                           │
        ┌──────────────────────────────────┼──────────────────────────────────┐
        │                                  │                                  │
┌───────▼─────────┐              ┌─────────▼─────────┐              ┌─────────▼─────────┐
│ Agent           │              │  SQLAlchemy ORM   │              │  Groq LLM Engine  │
│ Orchestrator    │              │  (SQLite/Postgres)│              │ (Llama-3.3-70b)   │
└───────┬─────────┘              └───────────────────┘              └───────────────────┘
        │
┌───────▼─────────────────────────────────────────────────────────────────────────────┐
│ 20 Autonomous Domain Agents                                                         │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 End-to-End Candidate Lifecycle Workflow

1. **Job Posting**: HR publishes job details. Agent 1 extracts skill requirements and Agent 2 syndicates to job boards.
2. **Candidate Application**: Candidate applies via Candidate Portal. Agent 3 collects the application, and Agent 4 parses the resume text into structured JSON.
3. **Automated Screening & Subdomain LLM Reasoning**:
   - Agent 5 measures ATS keyword overlap.
   - Agent 6 evaluates domain specialization to filter out domain mismatches (e.g. ML Engineers applying for Backend API roles).
   - Agent 7, 8 & 9 score experience, project complexity, and calculate composite ranking (0–100).
4. **Autonomous AI Video Interview**:
   - Agent 10 schedules session.
   - Agent 11 conducts interactive AI Video Avatar dialogue.
   - Agent 12 runs embedded live Python Coding IDE tests.
   - Agent 13 evaluates behavioral traits and culture fit.
5. **Human-in-the-Loop Approval**:
   - Agent 14 formulates an executive verdict (`STRONG HIRE` / `HIRE` / `REJECT`).
   - HR reviews candidate match profile and clicks **Approve** or **Reject**.
6. **Offer, Compliance & Onboarding**:
   - Agent 15 generates digital offer letters.
   - Agent 16 conducts PAN/Passport identity OCR checks.
   - Agent 17 logs Background Verification (BGV) checks.
   - Agent 18 generates IT onboarding checklists.
   - Agent 19 provisions fine-grained RBAC access (GitHub, AWS, Jira).
   - Agent 20 serves as 24/7 Employee AI Buddy.

---

## 📄 File Location
The authoritative backend guide and mermaid diagrams are maintained in [backend/README.md](file:///C:/Users/avish/.gemini/antigravity/scratch/TalentFlow-AI/backend/README.md).
