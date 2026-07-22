# Database ER Diagram

The database is structured into domain modules using SQLAlchemy ORM (compatible with SQLite & PostgreSQL).

```mermaid
erDiagram
    USERS {
        int id PK
        string email
        string hashed_password
        string full_name
        string role
        boolean is_active
        datetime created_at
    }

    JOBS {
        int id PK
        string title
        string department
        int experience_min
        int experience_max
        json mandatory_skills
        json good_to_have_skills
        json sub_domains
        text description
        string status
        json posted_platforms
    }

    CANDIDATES {
        int id PK
        string full_name
        string email
        string phone
        float total_experience_years
        string github_url
        string linkedin_url
    }

    APPLICATIONS {
        int id PK
        int job_id FK
        int candidate_id FK
        string current_stage
        float ats_score
        boolean subdomain_passed
        string detected_subdomain
        float ranking_score
        string decision_recommendation
        boolean hr_approved
    }

    AGENT_RUNS {
        int id PK
        int application_id FK
        int agent_number
        string agent_name
        string status
        text log_thought
        json output_data
    }

    INTERVIEWS {
        int id PK
        int application_id FK
        string scheduled_time
        string meet_link
        json technical_questions
        json coding_challenge
        float coding_score
        float overall_interview_score
    }

    OFFERS {
        int id PK
        int application_id FK
        string base_salary
        string joining_date
        json benefits
        string status
    }

    ONBOARDING_CHECKLISTS {
        int id PK
        int application_id FK
        json items
        float completion_percentage
    }

    JOBS ||--o{ APPLICATIONS : "receives"
    CANDIDATES ||--o{ APPLICATIONS : "submits"
    APPLICATIONS ||--o{ AGENT_RUNS : "logs"
    APPLICATIONS ||--o{ INTERVIEWS : "schedules"
    APPLICATIONS ||--o{ OFFERS : "generates"
    APPLICATIONS ||--o{ ONBOARDING_CHECKLISTS : "provisions"
```
