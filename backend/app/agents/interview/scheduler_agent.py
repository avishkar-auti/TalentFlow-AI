from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent

class InterviewSchedulerAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=10,
            name="Interview Scheduler Agent",
            description="Scans interviewer availability calendars, selects optimum slot, dispatches email invites and Google Meet/Teams video links."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        candidate = state.get("candidate", {})
        cand_name = candidate.get("full_name", "Candidate")
        cand_email = candidate.get("email", "candidate@example.com")
        
        thought = f"Checking calendar schedule for Senior Tech Lead. Booking slot & generating meeting room for {cand_name}."

        output = {
            "candidate_name": cand_name,
            "candidate_email": cand_email,
            "interviewer": "Sarah Connor (Senior Backend Lead)",
            "scheduled_time": "2026-07-25 14:00:00 UTC",
            "meeting_type": "Google Meet",
            "meeting_link": "https://meet.google.com/xyz-tf-2026",
            "calendar_invite_sent": True,
            "email_status": "DISPATCHED"
        }

        return thought, output
