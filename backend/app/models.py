# Backward compatibility wrapper for existing imports
from app.schemas import (
    Attachment,
    ChatMessage as Message,
    ChatRequest,
    ChatResponse
)

__all__ = ["Attachment", "Message", "ChatRequest", "ChatResponse"]
