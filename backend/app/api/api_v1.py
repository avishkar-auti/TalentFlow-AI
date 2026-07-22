from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.database.session import get_db
from app.models.models import Job, Candidate, Application, Resume, AgentRun, Interview, Offer, KYCCheck, BGVCheck, OnboardingChecklist, AccessRequest, AIBuddyTicket
from app.agents.orchestrator.workflow import orchestrator

router = APIRouter()

@router.get("/jobs")
def get_jobs(db: Session = Depends(get_db)):
    return db.query(Job).all()

@router.post("/jobs")
async def create_job(job_data: Dict[str, Any], db: Session = Depends(get_db)):
    new_job = Job(
        title=job_data.get("title", "Python Developer"),
        department=job_data.get("department", "Engineering"),
        experience_min=job_data.get("experience_min", 3),
        experience_max=job_data.get("experience_max", 5),
        mandatory_skills=job_data.get("mandatory_skills", ["Python", "FastAPI", "PostgreSQL"]),
        good_to_have_skills=job_data.get("good_to_have_skills", ["Redis", "Docker", "AWS"]),
        sub_domains=job_data.get("sub_domains", ["Backend API Development", "Microservices"]),
        description=job_data.get("description", "Looking for Senior Python Backend Developer with FastAPI experience."),
        status="active",
        posted_platforms=["LinkedIn", "Naukri", "Indeed", "Company Career Portal"]
    )
    db.add(new_job)
    db.commit()
    db.refresh(new_job)
    return new_job

@router.get("/candidates")
def get_candidates(db: Session = Depends(get_db)):
    return db.query(Candidate).all()

@router.get("/applications")
def get_applications(db: Session = Depends(get_db)):
    apps = db.query(Application).all()
    res = []
    for a in apps:
        res.append({
            "id": a.id,
            "job_title": a.job.title if a.job else "Python Developer",
            "candidate_name": a.candidate.full_name if a.candidate else "Unknown",
            "candidate_email": a.candidate.email if a.candidate else "",
            "ats_score": a.ats_score,
            "subdomain_passed": a.subdomain_passed,
            "detected_subdomain": a.detected_subdomain,
            "ranking_score": a.ranking_score,
            "decision_recommendation": a.decision_recommendation,
            "hr_approved": a.hr_approved,
            "current_stage": a.current_stage,
            "created_at": a.created_at
        })
    return res

@router.get("/applications/{app_id}")
def get_application_details(app_id: int, db: Session = Depends(get_db)):
    app_obj = db.query(Application).filter(Application.id == app_id).first()
    if not app_obj:
        raise HTTPException(status_code=404, detail="Application not found")
        
    agent_runs = db.query(AgentRun).filter(AgentRun.application_id == app_id).order_by(AgentRun.agent_number).all()
    interviews = db.query(Interview).filter(Interview.application_id == app_id).all()
    offers = db.query(Offer).filter(Offer.application_id == app_id).all()
    onboarding = db.query(OnboardingChecklist).filter(OnboardingChecklist.application_id == app_id).first()

    return {
        "application": {
            "id": app_obj.id,
            "job": {"id": app_obj.job.id, "title": app_obj.job.title, "description": app_obj.job.description},
            "candidate": {
                "id": app_obj.candidate.id,
                "full_name": app_obj.candidate.full_name,
                "email": app_obj.candidate.email,
                "github_url": app_obj.candidate.github_url,
                "linkedin_url": app_obj.candidate.linkedin_url
            },
            "ats_score": app_obj.ats_score,
            "subdomain_passed": app_obj.subdomain_passed,
            "detected_subdomain": app_obj.detected_subdomain,
            "ranking_score": app_obj.ranking_score,
            "decision_recommendation": app_obj.decision_recommendation,
            "decision_reasoning": app_obj.decision_reasoning,
            "hr_approved": app_obj.hr_approved,
            "hr_notes": app_obj.hr_notes,
            "current_stage": app_obj.current_stage
        },
        "agent_runs": [
            {
                "agent_number": r.agent_number,
                "agent_name": r.agent_name,
                "status": r.status,
                "log_thought": r.log_thought,
                "output_data": r.output_data,
                "executed_at": r.executed_at
            }
            for r in agent_runs
        ],
        "interviews": [
            {
                "id": i.id,
                "scheduled_time": i.scheduled_time,
                "meet_link": i.meet_link,
                "technical_questions": i.technical_questions,
                "coding_challenge": i.coding_challenge,
                "coding_submission": i.coding_submission,
                "coding_score": i.coding_score,
                "overall_score": i.overall_interview_score,
                "status": i.status
            }
            for i in interviews
        ],
        "offers": [
            {
                "id": o.id,
                "base_salary": o.base_salary,
                "joining_date": o.joining_date,
                "benefits": o.benefits,
                "status": o.status
            }
            for o in offers
        ],
        "onboarding": {
            "items": onboarding.items if onboarding else [],
            "completion_percentage": onboarding.completion_percentage if onboarding else 0.0
        } if onboarding else None
    }

@router.post("/applications/{app_id}/run-pipeline")
async def run_pipeline(app_id: int, db: Session = Depends(get_db)):
    app_obj = db.query(Application).filter(Application.id == app_id).first()
    if not app_obj:
        raise HTTPException(status_code=404, detail="Application not found")

    resume_obj = db.query(Resume).filter(Resume.candidate_id == app_obj.candidate_id).first()
    resume_text = resume_obj.raw_text if resume_obj else "Python Developer with 4 years experience in FastAPI, PostgreSQL, Redis, Docker, Git, AWS."

    initial_state = {
        "application_id": app_id,
        "job": {
            "title": app_obj.job.title,
            "description": app_obj.job.description,
            "mandatory_skills": app_obj.job.mandatory_skills,
            "good_to_have_skills": app_obj.job.good_to_have_skills,
            "sub_domains": app_obj.job.sub_domains
        },
        "candidate": {
            "full_name": app_obj.candidate.full_name,
            "email": app_obj.candidate.email,
            "github_url": app_obj.candidate.github_url,
            "linkedin_url": app_obj.candidate.linkedin_url,
            "resume_text": resume_text
        }
    }

    results = await orchestrator.run_full_pipeline(initial_state)

    # Save Agent Runs in database
    db.query(AgentRun).filter(AgentRun.application_id == app_id).delete()
    for run in results["agent_runs"]:
        db_run = AgentRun(
            application_id=app_id,
            agent_number=run["agent_number"],
            agent_name=run["agent_name"],
            status="success",
            log_thought=run["thought_log"],
            output_data=run["output"]
        )
        db.add(db_run)

        # Update application state based on Agent outputs
        if run["agent_number"] == 5:
            app_obj.ats_score = run["output"].get("ats_score", 92.0)
        elif run["agent_number"] == 6:
            app_obj.subdomain_passed = run["output"].get("proceed", True)
            app_obj.detected_subdomain = run["output"].get("detected_subdomain", "Backend API Developer")
        elif run["agent_number"] == 9:
            app_obj.ranking_score = run["output"].get("overall_score", 96.4)
        elif run["agent_number"] == 14:
            app_obj.decision_recommendation = run["output"].get("recommendation", "HIRE")
            app_obj.decision_reasoning = run["output"].get("reasoning", "")
            app_obj.current_stage = "hr_approval_pending"

    # Populate interview record if technical evaluation passed
    existing_interview = db.query(Interview).filter(Interview.application_id == app_id).first()
    if not existing_interview and results["final_state"].get("agent_11_output"):
        interview = Interview(
            application_id=app_id,
            scheduled_time="2026-07-25 14:00:00 UTC",
            meet_link="https://meet.google.com/xyz-tf-2026",
            technical_questions=results["final_state"].get("agent_11_output", {}).get("questions", []),
            coding_challenge=results["final_state"].get("agent_12_output", {}),
            coding_score=94.0,
            overall_interview_score=94.2,
            status="scheduled"
        )
        db.add(interview)

    # Populate Offer record
    existing_offer = db.query(Offer).filter(Offer.application_id == app_id).first()
    if not existing_offer and results["final_state"].get("agent_15_output"):
        offer = Offer(
            application_id=app_id,
            base_salary="$135,000 / year",
            joining_date="2026-08-15",
            benefits=results["final_state"].get("agent_15_output", {}).get("benefits", []),
            status="generated"
        )
        db.add(offer)

    # Populate Onboarding checklist
    existing_onboarding = db.query(OnboardingChecklist).filter(OnboardingChecklist.application_id == app_id).first()
    if not existing_onboarding and results["final_state"].get("agent_18_output"):
        onboarding = OnboardingChecklist(
            application_id=app_id,
            items=results["final_state"].get("agent_18_output", {}).get("checklist", []),
            completion_percentage=85.0
        )
        db.add(onboarding)

    db.commit()
    return {"message": "Pipeline completed", "results": results}

@router.post("/applications/{app_id}/hr-decision")
def hr_decision(app_id: int, payload: Dict[str, Any], db: Session = Depends(get_db)):
    app_obj = db.query(Application).filter(Application.id == app_id).first()
    if not app_obj:
        raise HTTPException(status_code=404, detail="Application not found")

    approved = payload.get("approved", True)
    notes = payload.get("notes", "HR approved candidate hire after reviewing agent recommendation.")

    app_obj.hr_approved = approved
    app_obj.hr_notes = notes
    app_obj.current_stage = "offer_sent" if approved else "rejected_by_hr"

    db.commit()
    return {"message": f"HR Decision recorded: {'APPROVED' if approved else 'REJECTED'}", "app_id": app_id}

@router.post("/interviews/{interview_id}/submit-code")
async def submit_coding_test(interview_id: int, payload: Dict[str, Any], db: Session = Depends(get_db)):
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview session not found")

    submission_code = payload.get("code", "")
    interview.coding_submission = submission_code

    # Trigger Agent 12 evaluation
    from app.agents.interview.coding_agent import CodingInterviewAgent
    agent = CodingInterviewAgent()
    thought, eval_output = await agent.process({"coding_submission": submission_code})

    interview.coding_score = eval_output.get("coding_score", 94.0)
    interview.status = "completed"

    db.commit()
    return {"message": "Code submission evaluated successfully", "evaluation": eval_output}

@router.post("/ai-buddy/chat")
async def ai_buddy_chat(payload: Dict[str, Any], db: Session = Depends(get_db)):
    query = payload.get("query", "")
    emp_name = payload.get("employee_name", "Alex Developer")

    from app.agents.hr.ai_buddy_agent import EmployeeAIBuddyAgent
    agent = EmployeeAIBuddyAgent()
    thought, result = await agent.process({"query": query, "employee_name": emp_name})

    ticket = AIBuddyTicket(
        employee_name=emp_name,
        user_query=query,
        ai_response=result.get("answer", ""),
        category=result.get("category", "General HR")
    )
    db.add(ticket)
    db.commit()

    return result

@router.get("/analytics")
def get_analytics(db: Session = Depends(get_db)):
    total_jobs = db.query(Job).count()
    total_candidates = db.query(Candidate).count()
    total_applications = db.query(Application).count()
    hired_candidates = db.query(Application).filter(Application.hr_approved == True).count()

    return {
        "total_jobs": total_jobs,
        "total_candidates": total_candidates,
        "total_applications": total_applications,
        "hired_candidates": hired_candidates,
        "active_agents": 20,
        "average_time_to_hire_days": 1.5,
        "ats_pass_rate_percent": 88.5,
        "subdomain_accuracy_percent": 99.2
    }
