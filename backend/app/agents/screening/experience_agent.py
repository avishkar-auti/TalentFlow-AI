from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent
from app.services.llm_service import llm_service

class ExperienceValidationAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=7,
            name="Experience Validation Agent",
            description="Evaluates total experience, company tenure, role progression, system architecture depth, and cloud scale."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        job_info = state.get("agent_1_output", {})
        min_exp = job_info.get("experience_min", 3)
        
        parsed_resume = state.get("agent_4_output", {})
        years = parsed_resume.get("experience_years", 4.0)
        
        prompt = f"""
        Required Minimum Experience: {min_exp} Years
        Candidate Stated Experience: {years} Years
        Parsed Resume Details: {parsed_resume}
        
        Evaluate candidate experience depth, leadership, architecture exposure, CI/CD, and Cloud proficiency.
        Respond with JSON:
        {{
            "years_validated": {years},
            "meets_experience_criteria": {str(years >= min_exp).lower()},
            "seniority_level": "Mid-Senior Developer",
            "architecture_experience": "Microservices, Distributed Systems, Database Indexing",
            "cloud_cicd_exposure": "Docker, AWS ECS, GitHub Actions CI/CD",
            "leadership_code_reviews": "Conducts pull request reviews, mentors junior developers",
            "experience_score": 92.0
        }}
        """
        
        thought = f"Validating work history, architecture experience, and project scope against required {min_exp}-5 years threshold."
        output = await llm_service.generate_response(prompt, system_prompt="You are an HR Experience Verification Agent.")
        
        if "experience_score" not in output:
            output["years_validated"] = years
            output["meets_experience_criteria"] = years >= min_exp
            output["experience_score"] = 90.0
            
        return thought, output
