# TalentFlow-AI — System Architecture

`TalentFlow-AI` is an enterprise autonomous recruitment and lifecycle orchestration platform powered by a 20-Agent Graph workflow.

## Technical Architecture Overview

```
                      ┌─────────────────────────────────────────┐
                      │          React + TypeScript UI          │
                      │  (HR Portal, 20-Agent Graph, IDE, Chat)  │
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
│ Orchestrator    │              │  (SQLite/PostgreSQL)│             │ (Llama-3.3-70b)   │
└───────┬─────────┘              └───────────────────┘              └───────────────────┘
        │
┌───────▼─────────────────────────────────────────────────────────────────────────────┐
│ 20 Specialized Autonomous Agents:                                                   │
│ Agent 1: Job Understanding          Agent 11: Interview AI                          │
│ Agent 2: Job Posting                Agent 12: Coding Interview                      │
│ Agent 3: Resume Collection          Agent 13: Behavioral Agent                      │
│ Agent 4: Resume Parsing             Agent 14: Decision Agent (HR Approval)          │
│ Agent 5: ATS Matching               Agent 15: Offer Agent                           │
│ Agent 6: Sub-domain Expert Agent ★  Agent 16: KYC Agent                             │
│ Agent 7: Experience Validation      Agent 17: Background Verification Agent         │
│ Agent 8: Project Verification       Agent 18: Onboarding Agent                      │
│ Agent 9: Ranking Agent              Agent 19: Access Management Agent               │
│ Agent 10: Interview Scheduler       Agent 20: Employee AI Buddy (RAG Assistant)     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## Key Architectural Principles

1. **Autonomous Domain Reasoning**:
   Agent 6 (Sub-domain Expert Agent) applies LLM context analysis rather than keyword counting. For example, if a job requires a *Backend API Developer* (FastAPI, SQL) and a candidate profile presents *Machine Learning* frameworks (PyTorch, TensorFlow, Pandas), Agent 6 correctly identifies the candidate as an ML Engineer and halts the technical pipeline to avoid false positives.

2. **Human-in-the-Loop Safeguard**:
   Agent 14 (Decision Agent) aggregates all evaluation metrics and formulates a hiring verdict with confidence %, strengths, and weaknesses. Crucially, the AI never hires automatically—it routes the verdict to the HR Decision Portal where HR must explicitly click **Approve** or **Reject**.

3. **Post-Onboarding Lifecycle Integration**:
   After hiring, Agents 16–20 handle document OCR (PAN/Passport), background checks, hardware shipping checklists, RBAC access provisioning (GitHub, AWS, Jira), and 24/7 Employee RAG assistance.
