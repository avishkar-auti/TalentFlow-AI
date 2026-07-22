# 20-Agent Catalog & Operational Design

| Agent # | Agent Name | Primary Responsibility | Input Payload | Output Payload |
|---|---|---|---|---|
| 1 | Job Understanding Agent | Extract mandatory/good-to-have skills, experience bounds, sub-domain | Raw Job Description text | Structured skills JSON & embeddings |
| 2 | Job Posting Agent | Broadcast job to external platforms (LinkedIn, Naukri, Indeed) | Job specification payload | Syndication status & URLs |
| 3 | Resume Collection Agent | Document ingestion & audit trail creation | PDF / Doc file blob | Database record ID & path |
| 4 | Resume Parsing Agent | Convert resume text into structured schema | Raw resume text | Parsed skills, projects, links |
| 5 | ATS Matching Agent | Match JD skills against candidate resume | Skills arrays | ATS match score % & missing skills |
| 6 | Sub-domain Expert Agent | High-level LLM domain reasoning (Backend API vs ML) | Candidate stack & projects | Detected subdomain & proceed flag |
| 7 | Experience Validation Agent | Evaluate seniority, architecture depth, cloud scale | Stated work history | Seniority score & cloud evaluation |
| 8 | Project Verification Agent | Verify tech stack authenticity & architecture complexity | Project descriptions | Project score (0-100) & complexity |
| 9 | Ranking Agent | Multi-modal weighted score calculation | Outputs from Agents 5–8 | Overall score (0-100) & tier rank |
| 10 | Interview Scheduler Agent | Calendar scanning & Google Meet invite generation | Candidate & lead email | Meeting link & schedule timestamp |
| 11 | Interview AI Agent | Generate stack-tailored technical questions | Candidate skills array | Tailored interview question set |
| 12 | Coding Interview Agent | Live coding problem & AST analysis | Code submission text | Correctness, time & space complexity |
| 13 | Behavioral Agent | Evaluate conflict resolution & leadership | Candidate STAR answers | Behavioral score & culture fit |
| 14 | Decision Agent | Synthesize end-to-end evaluation metrics into verdict | All agent run outputs | Hire/Hold/Reject verdict & confidence |
| 15 | Offer Agent | Generate formal offer letter & salary breakdown | Candidate & role details | Base salary, bonus, benefits PDF |
| 16 | KYC Agent | OCR document verification (PAN, Passport) | Identity document uploads | Match verification status |
| 17 | Background Verification Agent | Verify prior employment & university degree | Candidate background payload | Cleared BGV status |
| 18 | Onboarding Agent | Generate onboarding hardware & software checklist | Candidate & department | Task checklist & completion % |
| 19 | Access Management Agent | Provision fine-grained RBAC access (GitHub, AWS) | Target role & tool list | Approved access grants |
| 20 | Employee AI Buddy Agent | 24/7 post-onboarding HR/IT RAG assistant | Employee text query | Policy answer / IT support ticket |
