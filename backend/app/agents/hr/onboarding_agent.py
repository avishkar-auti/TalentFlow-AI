from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent

class OnboardingAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=18,
            name="Onboarding Agent",
            description="Generates personalized onboarding checklist (Laptop, Corporate Email, Slack/Teams, VPN, Insurance, Payroll setup)."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        candidate = state.get("candidate", {})
        cand_name = candidate.get("full_name", "Candidate")
        
        thought = f"Constructing tailored IT hardware and HR onboarding workflow for new hire {cand_name}."

        output = {
            "candidate_name": cand_name,
            "corporate_email_created": f"{cand_name.lower().replace(' ', '.')}@talentflow.ai",
            "checklist": [
                {"title": "Order MacBook Pro 16 M3 Max", "category": "Hardware", "status": "SHIPPED"},
                {"title": "Provision Corporate Google Workspace Email", "category": "IT", "status": "COMPLETED"},
                {"title": "Invite to Microsoft Teams & Slack channels", "category": "Communication", "status": "COMPLETED"},
                {"title": "Configure Cisco AnyConnect VPN profile", "category": "Security", "status": "PROVISIONED"},
                {"title": "Jira & Confluence workspace setup", "category": "Tools", "status": "ACTIVE"},
                {"title": "Health Insurance enrollment", "category": "Benefits", "status": "PENDING_SIGNATURE"},
                {"title": "Payroll direct deposit setup", "category": "Finance", "status": "READY"}
            ],
            "completion_percentage": 85.0
        }

        return thought, output
