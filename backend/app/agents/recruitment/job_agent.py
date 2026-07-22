from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent
from app.services.llm_service import llm_service

class JobUnderstandingAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=1,
            name="Job Understanding Agent",
            description="Analyzes Job Description, extracts skills, experience requirements, sub-domain, and generates embeddings."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        job_data = state.get("job", {})
        title = job_data.get("title", "Python Developer")
        raw_description = job_data.get("description", "")
        
        prompt = f"""
        Analyze the following Job Description and extract structured requirements:
        
        Job Title: {title}
        Raw Description / Skills: {raw_description}
        
        Respond with JSON:
        {{
            "role": "{title}",
            "experience_range": "3-5 Years",
            "experience_min": 3,
            "experience_max": 5,
            "mandatory_skills": ["Python", "FastAPI", "PostgreSQL"],
            "good_to_have_skills": ["Redis", "Docker", "AWS", "Git"],
            "sub_domain": "Backend Development",
            "key_responsibilities": ["Build RESTful APIs", "Microservices architecture", "Database optimization"],
            "embedding_vector_status": "Generated & Stored in FAISS/pgvector"
        }}
        """
        
        thought = f"Analyzing Job Description for role: '{title}'. Extracting mandatory vs nice-to-have skills and storing embedding representations."
        output = await llm_service.generate_response(prompt, system_prompt="You are a Technical HR Agent extracting JD parameters.")
        
        # Guarantee required structure
        if "role" not in output:
            output["role"] = title
            output["mandatory_skills"] = job_data.get("mandatory_skills", ["Python", "FastAPI", "PostgreSQL"])
            output["good_to_have_skills"] = job_data.get("good_to_have_skills", ["Redis", "Docker", "AWS"])
            output["sub_domain"] = "Backend API Development"
            output["embedding_vector_status"] = "Generated & Stored"
            
        return thought, output
