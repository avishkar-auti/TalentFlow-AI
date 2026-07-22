from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent

class OfferAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=15,
            name="Offer Agent",
            description="Generates formal offer letter payload, salary breakdown, stock options, health benefits, and downloadable PDF document."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        candidate = state.get("candidate", {})
        cand_name = candidate.get("full_name", "Candidate")
        
        thought = f"Drafting executive offer package for {cand_name} following HR approval."

        output = {
            "candidate_name": cand_name,
            "role": "Senior Python Backend Developer",
            "base_salary": "$135,000 / year",
            "joining_bonus": "$10,000",
            "equity_grant": "15,000 RSU units",
            "joining_date": "2026-08-15",
            "benefits": ["Premium Health Insurance", "401(k) 5% Match", "Remote Work Allowance", "Learning Stipend"],
            "offer_letter_pdf": f"uploads/offers/offer_{cand_name.lower().replace(' ', '_')}.pdf",
            "status": "OFFER_SENT_TO_CANDIDATE"
        }

        return thought, output
