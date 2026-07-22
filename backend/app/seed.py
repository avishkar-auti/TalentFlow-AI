from app.database.session import SessionLocal, engine
from app.database.base import Base
from app.models.models import Job, Candidate, Application, Resume
import asyncio
from app.agents.orchestrator.workflow import orchestrator

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # Check if already seeded
        if db.query(Job).first():
            print("Database already contains records. Skipping seed.")
            return

        print("Seeding Job Description...")
        python_job = Job(
            title="Python Developer",
            department="Engineering",
            experience_min=3,
            experience_max=5,
            mandatory_skills=["Python", "FastAPI", "PostgreSQL"],
            good_to_have_skills=["Redis", "Docker", "AWS", "Git", "Django"],
            sub_domains=["Backend API Development", "Microservices", "REST APIs", "Authentication"],
            description="""
            We are looking for a Senior Python Developer with 3-5 years of experience to join our core backend engineering team.
            
            Responsibilities:
            - Architect and build high-performance microservices using FastAPI & Python.
            - Design PostgreSQL relational schemas, write optimized SQL queries, and implement Redis caching.
            - Implement secure JWT / OAuth authentication and RESTful API endpoints.
            - Containerize microservices using Docker and deploy on AWS.
            """,
            status="active",
            posted_platforms=["LinkedIn", "Naukri", "Indeed", "Company Career Portal"]
        )
        db.add(python_job)
        db.commit()
        db.refresh(python_job)

        print("Seeding Candidate 1: Alex Backend Developer (True Backend API Dev)...")
        cand1 = Candidate(
            full_name="Alex Backend Developer",
            email="alex.backend@talentflow.ai",
            phone="+1 (555) 234-5678",
            current_company="TechCorp Systems",
            total_experience_years=4.0,
            github_url="https://github.com/alex-backend-dev",
            linkedin_url="https://linkedin.com/in/alex-backend-dev"
        )
        db.add(cand1)
        db.commit()
        db.refresh(cand1)

        resume1_text = """
        Alex Backend Developer | Senior Python Backend Engineer
        Email: alex.backend@talentflow.ai | Phone: +1 555 234 5678 | GitHub: github.com/alex-backend-dev
        
        SUMMARY:
        Experienced Backend Engineer with 4 years of expertise building high-throughput microservices in Python, FastAPI, REST APIs, PostgreSQL, Redis, and Docker.
        
        SKILLS:
        - Languages & Frameworks: Python, FastAPI, Django, REST APIs, JWT, SQLAlchemy, Celery
        - Databases & Caching: PostgreSQL, Redis, Kafka
        - Cloud & DevOps: Docker, Git, AWS (ECS, S3), CI/CD
        
        EXPERIENCE:
        TechCorp Systems — Senior Backend Engineer (2022 - Present)
        - Designed and deployed RESTful microservices using FastAPI, handling 15k requests/sec.
        - Reduced database response latency by 45% using Redis caching strategies.
        - Built secure JWT authentication & role-based authorization services.
        
        PROJECTS:
        - E-Commerce Microservice Engine: Built with FastAPI, PostgreSQL, Kafka, and Docker.
        """
        db_res1 = Resume(candidate_id=cand1.id, filename="alex_backend_resume.pdf", raw_text=resume1_text)
        db.add(db_res1)

        app1 = Application(
            job_id=python_job.id,
            candidate_id=cand1.id,
            current_stage="applied"
        )
        db.add(app1)
        db.commit()
        db.refresh(app1)

        print("Seeding Candidate 2: Marcus ML Engineer (Demonstrating Agent 6 Subdomain Filtering)...")
        cand2 = Candidate(
            full_name="Marcus Machine Learning Dev",
            email="marcus.ml@talentflow.ai",
            phone="+1 (555) 987-6543",
            current_company="AI Vision Analytics",
            total_experience_years=4.0,
            github_url="https://github.com/marcus-mldev",
            linkedin_url="https://linkedin.com/in/marcus-mldev"
        )
        db.add(cand2)
        db.commit()
        db.refresh(cand2)

        resume2_text = """
        Marcus ML Engineer | Machine Learning Specialist
        Email: marcus.ml@talentflow.ai | GitHub: github.com/marcus-mldev
        
        SUMMARY:
        Data Scientist and Machine Learning Engineer with 4 years of experience training neural networks and data processing pipelines in Python.
        
        SKILLS:
        - Machine Learning: TensorFlow, PyTorch, Scikit-Learn, Keras, OpenCV, Pandas, NumPy
        - Languages: Python, R
        - Tools: Jupyter, MLflow, Docker
        
        EXPERIENCE:
        AI Vision Analytics — ML Engineer (2022 - Present)
        - Trained computer vision convolutional neural networks (CNNs) in PyTorch.
        - Built ETL data pipelines using Pandas and Scikit-Learn.
        """
        db_res2 = Resume(candidate_id=cand2.id, filename="marcus_ml_resume.pdf", raw_text=resume2_text)
        db.add(db_res2)

        app2 = Application(
            job_id=python_job.id,
            candidate_id=cand2.id,
            current_stage="applied"
        )
        db.add(app2)
        db.commit()

        # Run pipeline asynchronously for Candidate 1 to pre-populate results
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        
        print("Running initial 20-Agent Pipeline simulation for Candidate 1...")
        initial_state = {
            "application_id": app1.id,
            "job": {
                "title": python_job.title,
                "description": python_job.description,
                "mandatory_skills": python_job.mandatory_skills,
                "good_to_have_skills": python_job.good_to_have_skills,
                "sub_domains": python_job.sub_domains
            },
            "candidate": {
                "full_name": cand1.full_name,
                "email": cand1.email,
                "github_url": cand1.github_url,
                "linkedin_url": cand1.linkedin_url,
                "resume_text": resume1_text
            }
        }
        res1 = loop.run_until_complete(orchestrator.run_full_pipeline(initial_state))
        
        from app.models.models import AgentRun, Interview, Offer, OnboardingChecklist
        for run in res1["agent_runs"]:
            db_run = AgentRun(
                application_id=app1.id,
                agent_number=run["agent_number"],
                agent_name=run["agent_name"],
                status="success",
                log_thought=run["thought_log"],
                output_data=run["output"]
            )
            db.add(db_run)

        app1.ats_score = 92.0
        app1.subdomain_passed = True
        app1.detected_subdomain = "Backend API Developer"
        app1.ranking_score = 96.4
        app1.decision_recommendation = "HIRE"
        app1.decision_reasoning = "Strong backend knowledge, Excellent FastAPI, Good SQL, Weak AWS."
        app1.current_stage = "hr_approval_pending"

        interview1 = Interview(
            application_id=app1.id,
            scheduled_time="2026-07-25 14:00:00 UTC",
            meet_link="https://meet.google.com/xyz-tf-2026",
            technical_questions=res1["final_state"].get("agent_11_output", {}).get("questions", []),
            coding_challenge=res1["final_state"].get("agent_12_output", {}),
            coding_score=94.0,
            overall_interview_score=94.2,
            status="scheduled"
        )
        db.add(interview1)

        offer1 = Offer(
            application_id=app1.id,
            base_salary="$135,000 / year",
            joining_date="2026-08-15",
            benefits=["Premium Health Insurance", "401(k) 5% Match", "Remote Work Allowance"],
            status="generated"
        )
        db.add(offer1)

        onboarding1 = OnboardingChecklist(
            application_id=app1.id,
            items=res1["final_state"].get("agent_18_output", {}).get("checklist", []),
            completion_percentage=85.0
        )
        db.add(onboarding1)

        print("Running initial 20-Agent Pipeline simulation for Candidate 2 (Marcus ML Dev)...")
        initial_state2 = {
            "application_id": app2.id,
            "job": {
                "title": python_job.title,
                "description": python_job.description,
                "mandatory_skills": python_job.mandatory_skills,
                "good_to_have_skills": python_job.good_to_have_skills,
                "sub_domains": python_job.sub_domains
            },
            "candidate": {
                "full_name": cand2.full_name,
                "email": cand2.email,
                "github_url": cand2.github_url,
                "linkedin_url": cand2.linkedin_url,
                "resume_text": resume2_text
            }
        }
        res2 = loop.run_until_complete(orchestrator.run_full_pipeline(initial_state2))
        
        for run in res2["agent_runs"]:
            db_run = AgentRun(
                application_id=app2.id,
                agent_number=run["agent_number"],
                agent_name=run["agent_name"],
                status="success",
                log_thought=run["thought_log"],
                output_data=run["output"]
            )
            db.add(db_run)

        app2.ats_score = 65.0
        app2.subdomain_passed = False
        app2.detected_subdomain = "Machine Learning Engineer"
        app2.ranking_score = 38.5
        app2.decision_recommendation = "REJECT"
        app2.decision_reasoning = "Subdomain mismatch: Candidate is a Machine Learning Engineer (PyTorch/TensorFlow) rather than a Backend API Developer (FastAPI/SQL). Although both use Python, candidate does not fit Backend Developer profile."
        app2.current_stage = "rejected_subdomain"

        db.commit()
        print("Database Seed and Pre-calculated Agent Simulations Complete!")
    except Exception as e:
        db.rollback()
        print(f"Seed Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
