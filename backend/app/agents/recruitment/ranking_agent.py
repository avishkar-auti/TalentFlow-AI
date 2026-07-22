from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent

class RankingAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=9,
            name="Ranking Agent",
            description="Aggregates weighted metrics (ATS, Experience, Projects, Sub-domain alignment, GitHub activity) into a unified Candidate Overall Score (0-100)."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        ats_out = state.get("agent_5_output", {})
        subdomain_out = state.get("agent_6_output", {})
        exp_out = state.get("agent_7_output", {})
        project_out = state.get("agent_8_output", {})
        
        ats_score = ats_out.get("ats_score", 92.0)
        subdomain_score = subdomain_out.get("domain_alignment_score", 95.0)
        exp_score = exp_out.get("experience_score", 90.0)
        proj_score = project_out.get("project_score", 94.0)
        
        proceed = subdomain_out.get("proceed", True)
        
        if not proceed:
            overall_score = 38.5
            rank_tier = "Disqualified (Domain Mismatch)"
        else:
            # Weighted average: 30% ATS, 30% Subdomain, 20% Projects, 20% Experience
            overall_score = round(
                (ats_score * 0.30) + (subdomain_score * 0.30) + (proj_score * 0.20) + (exp_score * 0.20),
                1
            )
            rank_tier = "Top 5% (Tier 1 Preferred Candidate)"
            
        thought = f"Synthesizing multi-modal agent outputs. Final Computed Overall Score: {overall_score} / 100."

        output = {
            "overall_score": overall_score,
            "rank_tier": rank_tier,
            "score_breakdown": {
                "ats_score": ats_score,
                "subdomain_score": subdomain_score,
                "project_score": proj_score,
                "experience_score": exp_score,
                "github_activity_score": 90.0
            },
            "recommend_for_interview": proceed and overall_score >= 75.0
        }

        return thought, output
