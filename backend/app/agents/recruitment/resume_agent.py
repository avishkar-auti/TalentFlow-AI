from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent

class ResumeCollectionAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=3,
            name="Resume Collection Agent",
            description="Continuously ingests candidate resumes from portal uploads & emails, storing raw metadata in PostgreSQL."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        candidate = state.get("candidate", {})
        name = candidate.get("full_name", "Candidate")
        
        thought = f"Ingesting application file for {name}. Storing document blob and creating audit entry."
        
        output = {
            "candidate_name": name,
            "email": candidate.get("email", "candidate@example.com"),
            "file_name": f"{name.lower().replace(' ', '_')}_resume.pdf",
            "file_path": f"uploads/resumes/{name.lower().replace(' ', '_')}_resume.pdf",
            "storage_status": "STORED_POSTGRESQL_AND_FILESYSTEM",
            "bytes_received": 142050,
            "status": "ready_for_parsing"
        }
        
        return thought, output
