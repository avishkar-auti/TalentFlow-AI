import time
from typing import Dict, Any, List
from app.agents.recruitment.job_agent import JobUnderstandingAgent
from app.agents.recruitment.posting_agent import JobPostingAgent
from app.agents.recruitment.resume_agent import ResumeCollectionAgent
from app.agents.recruitment.parser_agent import ResumeParsingAgent
from app.agents.recruitment.ats_agent import ATSMatchingAgent
from app.agents.screening.subdomain_agent import SubdomainExpertAgent
from app.agents.screening.experience_agent import ExperienceValidationAgent
from app.agents.screening.project_agent import ProjectVerificationAgent
from app.agents.recruitment.ranking_agent import RankingAgent
from app.agents.interview.scheduler_agent import InterviewSchedulerAgent
from app.agents.interview.interview_agent import InterviewAIAgent
from app.agents.interview.coding_agent import CodingInterviewAgent
from app.agents.interview.behavioural_agent import BehavioralAgent
from app.agents.interview.decision_agent import DecisionAgent
from app.agents.hr.offer_agent import OfferAgent
from app.agents.compliance.kyc_agent import KYCAgent
from app.agents.compliance.bgv_agent import BackgroundVerificationAgent
from app.agents.hr.onboarding_agent import OnboardingAgent
from app.agents.access.access_agent import AccessManagementAgent
from app.agents.hr.ai_buddy_agent import EmployeeAIBuddyAgent

class AgentOrchestrator:
    def __init__(self):
        self.agents = [
            JobUnderstandingAgent(),        # Agent 1
            JobPostingAgent(),              # Agent 2
            ResumeCollectionAgent(),        # Agent 3
            ResumeParsingAgent(),           # Agent 4
            ATSMatchingAgent(),             # Agent 5
            SubdomainExpertAgent(),         # Agent 6
            ExperienceValidationAgent(),    # Agent 7
            ProjectVerificationAgent(),     # Agent 8
            RankingAgent(),                 # Agent 9
            InterviewSchedulerAgent(),      # Agent 10
            InterviewAIAgent(),             # Agent 11
            CodingInterviewAgent(),         # Agent 12
            BehavioralAgent(),              # Agent 13
            DecisionAgent(),                # Agent 14
            OfferAgent(),                   # Agent 15
            KYCAgent(),                     # Agent 16
            BackgroundVerificationAgent(),  # Agent 17
            OnboardingAgent(),              # Agent 18
            AccessManagementAgent(),        # Agent 19
            EmployeeAIBuddyAgent()          # Agent 20
        ]

    async def run_full_pipeline(self, initial_state: Dict[str, Any]) -> Dict[str, Any]:
        state = dict(initial_state)
        agent_results: List[Dict[str, Any]] = []

        print("Starting TalentFlow-AI 20-Agent Pipeline...")

        for agent in self.agents:
            result = await agent.execute(state)
            agent_results.append(result)
            
            # Pass output key to global state for downstream agents
            state[f"agent_{agent.agent_number}_output"] = result["output"]

            # Early break if Agent 6 Sub-domain Expert flags domain mismatch
            if agent.agent_number == 6 and not result["output"].get("proceed", True):
                print(f"[Orchestrator] Candidate disqualified by Agent 6 ({result['output'].get('detected_subdomain')}). Halting technical pipeline.")
                # We still run DecisionAgent (Agent 14) to document the rejection cleanly
                decision_res = await self.agents[13].execute(state) # Agent 14
                agent_results.append(decision_res)
                state[f"agent_14_output"] = decision_res["output"]
                break

        return {
            "application_id": state.get("application_id"),
            "candidate_name": state.get("candidate", {}).get("full_name"),
            "job_title": state.get("job", {}).get("title"),
            "total_agents_run": len(agent_results),
            "agent_runs": agent_results,
            "final_state": state
        }

    async def run_single_agent(self, agent_number: int, state: Dict[str, Any]) -> Dict[str, Any]:
        for agent in self.agents:
            if agent.agent_number == agent_number:
                return await agent.execute(state)
        raise ValueError(f"Agent number {agent_number} not found.")

orchestrator = AgentOrchestrator()
