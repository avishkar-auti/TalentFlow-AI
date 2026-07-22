# REST API Documentation

Base URL: `http://localhost:8000/api/v1`

## Endpoints

### 1. Jobs API
- `GET /jobs`: Fetch all published job openings.
- `POST /jobs`: Create new job opening. Automatically triggers Agent 1 (Job Understanding) & Agent 2 (Job Posting).

### 2. Applications & Agent Pipeline API
- `GET /applications`: List candidate applications with ATS scores, subdomain status, ranking, and HR approval state.
- `GET /applications/{id}`: Detailed trace of application including all 20 agent runs, interview questions, offer letter, and onboarding checklist.
- `POST /applications/{id}/run-pipeline`: Execute the complete 20-Agent pipeline on demand.

### 3. HR Decision API
- `POST /applications/{id}/hr-decision`: Submit human HR approval decision (`approved: true/false`, `notes: "..."`).

### 4. Technical Interview & Coding API
- `POST /interviews/{id}/submit-code`: Submit candidate Python code to Agent 12 for automated evaluation.

### 5. Employee AI Buddy API
- `POST /ai-buddy/chat`: Send employee query (`query`, `employee_name`). Agent 20 performs RAG lookup or creates IT ticket.

### 6. Analytics API
- `GET /analytics`: Summary metrics for recruitment dashboard.
