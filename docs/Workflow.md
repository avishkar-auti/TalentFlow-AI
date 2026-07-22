# Workflow & Orchestration Design

```
HR Creates Job -> Agent 1 (JD Analysis) -> Agent 2 (Syndication)
                                                  │
                                                  ▼
                                      Agent 3 (Resume Ingestion)
                                                  │
                                                  ▼
                                      Agent 4 (Resume Parsing)
                                                  │
                                                  ▼
                                      Agent 5 (ATS Matching)
                                                  │
                                                  ▼
                                    Agent 6 (Sub-domain Expert)
                                       │                    │
                              [Pass / Match]         [Domain Mismatch]
                                       │                    │
                                       ▼                    ▼
                           Agent 7 (Experience)   Halt Technical Flow
                           Agent 8 (Projects)     Agent 14 (Reject Log)
                           Agent 9 (Ranking)
                                       │
                                       ▼
                           Agent 10 (Scheduler)
                           Agent 11 (Interview AI)
                           Agent 12 (Coding Evaluator)
                           Agent 13 (Behavioral)
                                       │
                                       ▼
                           Agent 14 (Decision Agent)
                                       │
                                [Awaiting HR Click]
                                       │
                           ┌───────────┴───────────┐
                      [HR Approve]             [HR Reject]
                           │                       │
                           ▼                       ▼
                     Agent 15 (Offer)        Candidate Rejected
                     Agent 16 (KYC)
                     Agent 17 (BGV)
                     Agent 18 (Onboarding)
                     Agent 19 (Access Management)
                     Agent 20 (Employee AI Buddy)
```
