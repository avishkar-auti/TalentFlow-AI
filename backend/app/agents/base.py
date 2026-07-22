import time
from typing import Dict, Any
from app.services.llm_service import llm_service

class BaseAgent:
    def __init__(self, agent_number: int, name: str, description: str):
        self.agent_number = agent_number
        self.name = name
        self.description = description

    async def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        start_time = time.time()
        thought_log, output = await self.process(state)
        duration = round(time.time() - start_time, 2)
        
        result = {
            "agent_number": self.agent_number,
            "agent_name": self.name,
            "description": self.description,
            "thought_log": thought_log,
            "output": output,
            "execution_time_seconds": duration,
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
        }
        return result

    async def process(self, state: Dict[str, Any]) -> tuple[str, Dict[str, Any]]:
        raise NotImplementedError("Each agent must implement process()")
