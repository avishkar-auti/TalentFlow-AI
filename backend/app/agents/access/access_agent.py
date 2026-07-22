from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent

class AccessManagementAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=19,
            name="Access Management Agent",
            description="Automatically triggers and routes system access requests for GitHub, Bitbucket, Jira, AWS, and Staging Databases based on role."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        candidate = state.get("candidate", {})
        cand_name = candidate.get("full_name", "Candidate")
        
        thought = f"Provisioning fine-grained RBAC access across GitHub, AWS, and Database environments for {cand_name}."

        output = {
            "candidate_name": cand_name,
            "role": "Senior Python Backend Developer",
            "access_requests": [
                {"resource": "GitHub Enterprise Organization", "permission": "Write / PR Access", "status": "APPROVED"},
                {"resource": "AWS Dev-Staging Environment", "permission": "Developer IAM Role", "status": "APPROVED"},
                {"resource": "PostgreSQL Staging DB", "permission": "Read-Write Schema Access", "status": "APPROVED"},
                {"resource": "Bitbucket Repositories", "permission": "Read Access", "status": "APPROVED"},
                {"resource": "Jira Project Board", "permission": "Member", "status": "APPROVED"}
            ],
            "total_requested": 5,
            "total_approved": 5
        }

        return thought, output
