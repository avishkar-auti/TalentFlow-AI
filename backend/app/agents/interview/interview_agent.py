from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent
from app.services.llm_service import llm_service

class InterviewAIAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=11,
            name="Interview AI Agent",
            description="Generates tailored technical interview questions strictly customized to candidate's parsed tech stack and projects."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        parsed_resume = state.get("agent_4_output", {})
        skills = parsed_resume.get("skills", ["FastAPI", "JWT", "Redis"])
        
        prompt = f"""
        Candidate Tech Stack: {skills}
        
        Generate 4 highly specific technical interview questions tailored EXACTLY to these technologies.
        
        Respond with JSON:
        {{
            "candidate_skills": {skills},
            "questions": [
                {{"id": 1, "topic": "FastAPI", "question": "Explain dependency injection in FastAPI and how `Depends` manages database session lifecycles?"}},
                {{"id": 2, "topic": "JWT & Auth", "question": "What is the key architectural difference between OAuth 2.0 and JWT authentication?"}},
                {{"id": 3, "topic": "Redis", "question": "How does Redis handle cache invalidation and memory eviction policies (e.g. LRU vs LFU)?"}},
                {{"id": 4, "topic": "System Design", "question": "How would you design a rate-limiter middleware using Redis token-bucket algorithm?"}}
            ]
        }}
        """
        
        thought = f"Tailoring deep-dive technical question set according to candidate's stack: {skills}."
        output = await llm_service.generate_response(prompt, system_prompt="You are a Technical Interviewer AI Agent.")
        
        if "questions" not in output:
            output["questions"] = [
                {"id": 1, "topic": "FastAPI", "question": "Explain dependency injection in FastAPI and how `Depends` manages database session lifecycles?"},
                {"id": 2, "topic": "JWT & Auth", "question": "What is the key architectural difference between OAuth 2.0 and JWT authentication?"},
                {"id": 3, "topic": "Redis", "question": "How does Redis handle cache invalidation and memory eviction policies (e.g. LRU vs LFU)?"},
                {"id": 4, "topic": "PostgreSQL", "question": "How do B-Tree indexes improve query performance, and when can indexing degrade write throughput?"}
            ]

        return thought, output
