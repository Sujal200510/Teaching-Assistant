"""
This module can be used to define specific tutor agents with custom behaviors,
tools, or distinct system prompts built on top of the base assistant.
"""
from app.assistant import get_assistant_response

class TutorAgent:
    def __init__(self, custom_prompt: str = None):
        self.custom_prompt = custom_prompt
        
    def chat(self, messages: list[dict]) -> str:
        # Custom logic for tutor can be added here, such as injecting context.
        return get_assistant_response(messages)
