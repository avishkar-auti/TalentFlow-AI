from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent
from app.services.llm_service import llm_service

class ResumeParsingAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=4,
            name="Resume Parsing Agent",
            description="Extracts structured JSON containing skills, work experience, projects, education, certifications, GitHub, and LinkedIn links."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        candidate = state.get("candidate", {})
        raw_resume = state.get("resume_text", candidate.get("resume_text", ""))
        
        prompt = f"""
        Extract structured details from the following resume text:
        
        {raw_resume}
        
        Return JSON with fields:
        {{
            "name": "{candidate.get('full_name', '')}",
            "email": "{candidate.get('email', '')}",
            "experience_years": 4.0,
            "skills": ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "Git", "AWS"],
            "projects": [
                {{"name": "E-Commerce Microservices", "tech_stack": ["FastAPI", "PostgreSQL", "Kafka", "Docker"], "description": "Built scalable backend API architecture."}}
            ],
            "education": "B.Tech in Computer Science",
            "certifications": ["AWS Certified Solutions Architect"],
            "github": "https://github.com/candidate",
            "linkedin": "https://linkedin.com/in/candidate",
            "achievements": ["Reduced API latency by 45% using Redis caching"]
        }}
        """
        
        thought = f"Parsing resume text into structured schema for candidate: {candidate.get('full_name')}."
        output = await llm_service.generate_response(prompt, system_prompt="You are a Resume Parser Agent extracting JSON data.")
        
        # Ensure mandatory keys fallback
        if "skills" not in output or not isinstance(output.get("skills"), list):
            output["skills"] = candidate.get("skills", ["Python", "FastAPI", "PostgreSQL"])
            output["experience_years"] = candidate.get("total_experience_years", 4.0)
            output["projects"] = candidate.get("projects", [])
            output["github"] = candidate.get("github_url", "https://github.com/candidate")
            output["linkedin"] = candidate.get("linkedin_url", "https://linkedin.com/in/candidate")

        return thought, output
