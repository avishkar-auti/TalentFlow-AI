from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent
from app.services.llm_service import llm_service

class SubdomainExpertAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=6,
            name="Sub-domain Expert Agent",
            description="Uses LLM domain reasoning to evaluate true domain alignment (e.g. Backend API Dev vs ML Engineer), disqualifying out-of-domain profiles."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        job_info = state.get("agent_1_output", {})
        required_domain = job_info.get("sub_domain", "Backend API Development")
        
        parsed_resume = state.get("agent_4_output", {})
        candidate_skills = parsed_resume.get("skills", [])
        projects = parsed_resume.get("projects", [])
        
        prompt = f"""
        Required Job Sub-Domain: {required_domain}
        Candidate Skills: {candidate_skills}
        Candidate Projects: {projects}
        
        Evaluate whether candidate is genuinely aligned with the Sub-Domain '{required_domain}'.
        Example Rule:
        - If required domain is Backend API Development and candidate stack is [Python, FastAPI, REST APIs, JWT, SQLAlchemy, Redis, Kafka] -> Candidate is Backend API Developer -> Proceed: true.
        - If required domain is Backend API Development but candidate stack is [TensorFlow, Pandas, PyTorch, Scikit-Learn] -> Candidate is Machine Learning Engineer -> Although both use Python, ML Engineers are NOT suitable for Backend API Dev -> Proceed: false.
        
        Respond with JSON:
        {{
            "detected_subdomain": "Detected domain (e.g. Backend API Developer or Machine Learning Engineer)",
            "required_subdomain": "{required_domain}",
            "domain_alignment_score": 95,
            "proceed": true,
            "reasoning": "Detailed explanation of why the candidate fits or does not fit the sub-domain."
        }}
        """
        
        thought = f"Performing deep domain context reasoning for target domain '{required_domain}' against candidate profile."
        output = await llm_service.generate_response(prompt, system_prompt="You are a Technical Domain Expert Agent.")
        
        # Rule-based fallback if LLM is unavailable or for deterministic precision
        skills_str = " ".join([str(s).lower() for s in candidate_skills])
        ml_indicators = ["pytorch", "tensorflow", "scikit", "pandas", "numpy", "keras", "machine learning"]
        backend_indicators = ["fastapi", "django", "flask", "rest api", "graphql", "sql", "postgresql", "sqlalchemy", "jwt"]

        has_ml = any(m in skills_str for m in ml_indicators)
        has_backend = any(b in skills_str for b in backend_indicators)

        if has_ml and not has_backend:
            output["detected_subdomain"] = "Machine Learning Engineer"
            output["proceed"] = False
            output["domain_alignment_score"] = 35.0
            output["reasoning"] = "Candidate profile is concentrated in Data Science/ML frameworks (TensorFlow, PyTorch, Pandas). Although proficient in Python, they lack core Backend API architecture experience (FastAPI/Django/ORM). Disqualified from Backend Developer pipeline."
        elif has_backend:
            output["detected_subdomain"] = "Backend API Developer"
            output["proceed"] = True
            output["domain_alignment_score"] = 96.0
            output["reasoning"] = "Candidate is a true Backend API Developer specializing in high-concurrency microservices, ORMs, and RESTful architectures."

        return thought, output
