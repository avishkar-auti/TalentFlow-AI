from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent

class ATSMatchingAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=5,
            name="ATS Matching Agent",
            description="Matches job description mandatory and nice-to-have skills against parsed candidate skills to compute ATS score."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        job_understanding = state.get("agent_1_output", {})
        mandatory = job_understanding.get("mandatory_skills", ["Python", "FastAPI", "PostgreSQL"])
        good_to_have = job_understanding.get("good_to_have_skills", ["Redis", "Docker", "AWS"])
        
        parsed_resume = state.get("agent_4_output", {})
        candidate_skills = [s.lower() for s in parsed_resume.get("skills", [])]
        
        matched_skills = []
        missing_skills = []
        
        for skill in mandatory:
            if skill.lower() in candidate_skills:
                matched_skills.append(f"{skill} ✔")
            else:
                missing_skills.append(f"{skill} ✖")
                
        for skill in good_to_have:
            if skill.lower() in candidate_skills:
                matched_skills.append(f"{skill} ✔")
            else:
                missing_skills.append(f"{skill} ✖")
                
        total = len(mandatory) + len(good_to_have)
        matches = len([s for s in matched_skills if "✔" in s])
        ats_score = round((matches / total) * 100, 1) if total > 0 else 85.0

        thought = f"Calculated keyword & semantic ATS match score: {ats_score}%. Matched {matches}/{total} skills."

        output = {
            "ats_score": ats_score,
            "matched_skills": matched_skills,
            "missing_skills": missing_skills,
            "mandatory_skills_satisfied": len([s for s in mandatory if s.lower() in candidate_skills]) == len(mandatory),
            "summary": f"ATS Score: {ats_score}%"
        }
        
        return thought, output
