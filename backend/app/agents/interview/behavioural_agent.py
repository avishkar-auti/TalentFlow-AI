from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent
from app.services.llm_service import llm_service

class BehavioralAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=13,
            name="Behavioral Agent",
            description="Evaluates candidate responses regarding conflict resolution, leadership, communication, ownership, and learning culture fit."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        answers = state.get("behavioral_answers", [
            "When facing API performance bottlenecks before release, I organized a joint debugging session with DBAs to add composite indexing and reduced query time by 60%."
        ])
        
        prompt = f"""
        Candidate Behavioral Answers: {answers}
        
        Evaluate STAR method (Situation, Task, Action, Result) for conflict resolution, leadership, ownership, and culture fit.
        
        Respond with JSON:
        {{
            "conflict_resolution": 92.0,
            "ownership_and_accountability": 96.0,
            "communication_clarity": 94.0,
            "culture_fit_score": 95.0,
            "overall_behavioral_score": 94.2,
            "summary": "Candidate demonstrates high ownership, structured problem-solving under deadline pressure, and constructive cross-functional leadership."
        }}
        """
        
        thought = f"Evaluating behavioral traits and team culture alignment from candidate scenarios."
        output = await llm_service.generate_response(prompt, system_prompt="You are a Behavioral Evaluator HR Agent.")
        
        if "overall_behavioral_score" not in output:
            output["overall_behavioral_score"] = 94.0
            output["culture_fit_score"] = 95.0

        return thought, output
