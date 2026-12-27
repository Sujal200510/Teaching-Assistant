import re
from pydantic import BaseModel, field_validator
from typing import List, Optional
from datetime import datetime

# ================================
# Auth & User Schemas
# ================================

EMAIL_REGEX = re.compile(r"^[\w\.-]+@[\w\.-]+\.\w+$")

class UserCreate(BaseModel):
    full_name: str
    email: str
    password: str
    study_subject: Optional[str] = ""

    @field_validator("email")
    @classmethod
    def validate_email(cls, v: str) -> str:
        v = v.strip().lower()
        if not EMAIL_REGEX.match(v):
            raise ValueError("Invalid email address format")
        return v

class UserLogin(BaseModel):
    email: str
    password: str

    @field_validator("email")
    @classmethod
    def validate_email(cls, v: str) -> str:
        v = v.strip().lower()
        if not EMAIL_REGEX.match(v):
            raise ValueError("Invalid email address format")
        return v

class UserOut(BaseModel):
    id: int
    full_name: str
    email: str
    study_subject: Optional[str] = ""
    university: Optional[str] = ""
    year_of_study: Optional[str] = ""
    learning_style: Optional[str] = ""
    preferred_language: Optional[str] = ""
    bio: Optional[str] = ""
    avatar_url: Optional[str] = ""
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[str] = None
    study_subject: Optional[str] = None
    university: Optional[str] = None
    year_of_study: Optional[str] = None
    learning_style: Optional[str] = None
    preferred_language: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None

    @field_validator("email")
    @classmethod
    def validate_optional_email(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            v = v.strip().lower()
            if not EMAIL_REGEX.match(v):
                raise ValueError("Invalid email address format")
        return v

class PasswordChange(BaseModel):
    current_password: str
    new_password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

# ================================
# Conversation & History Schemas
# ================================

class MessageCreate(BaseModel):
    role: str = "user"
    content: str

class MessageOut(BaseModel):
    id: int
    conversation_id: int
    role: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True

class ConversationCreate(BaseModel):
    title: Optional[str] = "New Chat"

class ConversationOut(BaseModel):
    id: int
    user_id: int
    title: str
    created_at: datetime
    messages: Optional[List[MessageOut]] = []

    class Config:
        from_attributes = True

# ================================
# Chat & LLM Schemas
# ================================

class Attachment(BaseModel):
    name: str
    type: str
    data: Optional[str] = None

class ChatMessage(BaseModel):
    role: str
    content: str
    attachments: Optional[List[Attachment]] = None

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    conversation_id: Optional[int] = None

class ChatResponse(BaseModel):
    response: str
    conversation_id: Optional[int] = None
