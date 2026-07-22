from typing import Dict, Any, Tuple
from app.agents.base import BaseAgent
from app.services.llm_service import llm_service

class EmployeeAIBuddyAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_number=20,
            name="Employee AI Buddy Agent",
            description="Post-onboarding employee assistant using RAG to answer HR/IT questions or initiate IT support tickets automatically."
        )

    async def process(self, state: Dict[str, Any]) -> Tuple[str, Dict[str, Any]]:
        user_query = state.get("query", "How do I request VPN access and reset my password?")
        employee_name = state.get("employee_name", "Alex Developer")
        
        prompt = f"""
        Employee Name: {employee_name}
        Employee Query: "{user_query}"
        
        Internal Knowledge Base Context:
        - Leave Policy: 24 Paid Leaves per year (6 Casual, 12 Sick, 6 Privilege). Apply via HR Portal.
        - VPN Access: Download Cisco AnyConnect from https://vpn.talentflow.ai. Log in using corporate email credentials + Okta 2FA.
        - GitHub Access: Access is provisioned by Access Management Agent upon joining. Open IT ticket if extra repo permissions needed.
        - Password Reset: Self-service reset at https://identity.talentflow.ai/reset.
        - Laptop & Hardware: Hardware replacement requests require Manager approval via IT Helpdesk.
        
        Provide helpful response and indicate if an automated support ticket was raised.
        
        Respond with JSON:
        {{
            "answer": "Detailed answer matching policy context",
            "action_taken": "RAG Knowledge Base Answered / Automated Ticket Created",
            "ticket_created": false,
            "ticket_id": null,
            "category": "IT & Access Policy"
        }}
        """
        
        thought = f"Processing RAG search for employee query: '{user_query}'."
        output = await llm_service.generate_response(prompt, system_prompt="You are Employee AI Buddy, a helpful internal HR/IT Assistant.")
        
        if "answer" not in output:
            output["answer"] = "To connect to the VPN, download Cisco AnyConnect from https://vpn.talentflow.ai and sign in with your corporate SSO credentials. For password reset, visit https://identity.talentflow.ai/reset."
            output["action_taken"] = "RAG Knowledge Base Answered"
            output["ticket_created"] = False

        return thought, output
