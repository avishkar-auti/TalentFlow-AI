from sqlalchemy import Column, Integer, String, Text, Float, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    role = Column(String(50), default="recruiter") # hr, recruiter, candidate, employee, admin
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    department = Column(String(255), default="Engineering")
    experience_min = Column(Integer, default=3)
    experience_max = Column(Integer, default=5)
    mandatory_skills = Column(JSON, default=list)
    good_to_have_skills = Column(JSON, default=list)
    sub_domains = Column(JSON, default=list)
    description = Column(Text, nullable=False)
    status = Column(String(50), default="active") # draft, active, closed
    posted_platforms = Column(JSON, default=list) # linkedin, naukri, indeed, career_portal
    created_at = Column(DateTime, default=datetime.utcnow)

    applications = relationship("Application", back_populates="job")

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    phone = Column(String(50), nullable=True)
    current_company = Column(String(255), nullable=True)
    total_experience_years = Column(Float, default=0.0)
    github_url = Column(String(255), nullable=True)
    linkedin_url = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    applications = relationship("Application", back_populates="candidate")
    resumes = relationship("Resume", back_populates="candidate")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("jobs.id"), nullable=False)
    candidate_id = Column(Integer, ForeignKey("candidates.id"), nullable=False)
    current_stage = Column(String(100), default="applied") # applied, parsed, ats_matched, subdomain_passed, ranked, scheduled, interviewed, decision_pending, offer_sent, kyc_completed, onboarded
    ats_score = Column(Float, default=0.0)
    subdomain_passed = Column(Boolean, default=True)
    detected_subdomain = Column(String(255), nullable=True)
    ranking_score = Column(Float, default=0.0)
    decision_recommendation = Column(String(50), nullable=True) # HIRE, HOLD, REJECT
    decision_reasoning = Column(Text, nullable=True)
    hr_approved = Column(Boolean, nullable=True) # None=pending, True=approved, False=rejected
    hr_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    job = relationship("Job", back_populates="applications")
    candidate = relationship("Candidate", back_populates="applications")
    agent_runs = relationship("AgentRun", back_populates="application")
    interviews = relationship("Interview", back_populates="application")
    offers = relationship("Offer", back_populates="application")

class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id"), nullable=False)
    filename = Column(String(255), nullable=False)
    raw_text = Column(Text, nullable=False)
    parsed_json = Column(JSON, default=dict)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    candidate = relationship("Candidate", back_populates="resumes")

class AgentRun(Base):
    __tablename__ = "agent_runs"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    agent_number = Column(Integer, nullable=False)
    agent_name = Column(String(100), nullable=False)
    status = Column(String(50), default="success") # pending, running, success, failed
    log_thought = Column(Text, nullable=True)
    input_data = Column(JSON, default=dict)
    output_data = Column(JSON, default=dict)
    executed_at = Column(DateTime, default=datetime.utcnow)

    application = relationship("Application", back_populates="agent_runs")

class Interview(Base):
    __tablename__ = "interviews"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    scheduled_time = Column(String(100), nullable=True)
    meet_link = Column(String(255), nullable=True)
    interviewer_email = Column(String(255), default="tech.lead@talentflow.ai")
    
    # Question & Answers JSON
    technical_questions = Column(JSON, default=list)
    coding_challenge = Column(JSON, default=dict)
    coding_submission = Column(Text, nullable=True)
    coding_score = Column(Float, default=0.0)
    behavioral_questions = Column(JSON, default=list)
    behavioral_score = Column(Float, default=0.0)
    overall_interview_score = Column(Float, default=0.0)
    status = Column(String(50), default="scheduled") # scheduled, completed

    application = relationship("Application", back_populates="interviews")

class Offer(Base):
    __tablename__ = "offers"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    base_salary = Column(String(100), default="$120,000 / year")
    joining_date = Column(String(100), default="2026-08-15")
    benefits = Column(JSON, default=list)
    status = Column(String(50), default="generated") # generated, sent, accepted
    created_at = Column(DateTime, default=datetime.utcnow)

    application = relationship("Application", back_populates="offers")

class KYCCheck(Base):
    __tablename__ = "kyc_checks"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    document_type = Column(String(100), default="PAN & Passport")
    extracted_details = Column(JSON, default=dict)
    has_mismatch = Column(Boolean, default=False)
    mismatch_details = Column(Text, nullable=True)
    status = Column(String(50), default="verified")

class BGVCheck(Base):
    __tablename__ = "bgv_checks"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    education_verified = Column(Boolean, default=True)
    employment_verified = Column(Boolean, default=True)
    reference_verified = Column(Boolean, default=True)
    overall_status = Column(String(50), default="cleared")

class OnboardingChecklist(Base):
    __tablename__ = "onboarding_checklists"

    id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.id"), nullable=False)
    items = Column(JSON, default=list) # [{title, done, category}]
    completion_percentage = Column(Float, default=0.0)

class AccessRequest(Base):
    __tablename__ = "access_requests"

    id = Column(Integer, primary_key=True, index=True)
    employee_name = Column(String(255), nullable=False)
    resource = Column(String(100), nullable=False) # GitHub, AWS, Jira, VPN, DB
    status = Column(String(50), default="approved")
    requested_at = Column(DateTime, default=datetime.utcnow)

class AIBuddyTicket(Base):
    __tablename__ = "ai_buddy_tickets"

    id = Column(Integer, primary_key=True, index=True)
    employee_name = Column(String(255), nullable=False)
    user_query = Column(Text, nullable=False)
    ai_response = Column(Text, nullable=False)
    category = Column(String(100), default="General HR / IT")
    created_at = Column(DateTime, default=datetime.utcnow)
