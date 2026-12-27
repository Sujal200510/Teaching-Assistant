import logging
from contextlib import asynccontextmanager
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.config import LM_STUDIO_URL, MODEL
from app.database import get_db, init_db
from app.db_models import User, Conversation, Message
from app.schemas import (
    UserCreate,
    UserLogin,
    UserOut,
    UserUpdate,
    PasswordChange,
    Token,
    ConversationCreate,
    ConversationOut,
    MessageOut,
    ChatRequest,
    ChatResponse
)
from app.auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    get_optional_current_user
)
from app.assistant import get_assistant_response

logger = logging.getLogger("sage_api")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize DB tables upon application startup
    try:
        init_db()
        logger.info("Database initialized successfully.")
    except Exception as e:
        logger.error(f"Error during database initialization: {e}")
    yield

app = FastAPI(
    title="SAGE Teaching Assistant API",
    description="API for Smart AI Guided Education backend with MySQL persistence and Auth.",
    version="2.0.0",
    lifespan=lifespan
)

# Explicit allowed origins for CORS (CORS Bug 4 fixed: credentials allowed with explicit origins)
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================
# Root & Health Endpoints
# ==========================================

@app.get("/")
def read_root():
    return {
        "status": "ok",
        "message": "Welcome to SAGE Teaching Assistant API",
        "lm_studio_url": LM_STUDIO_URL,
        "model": MODEL,
        "database": "MySQL (Connected)"
    }

# ==========================================
# Authentication Endpoints
# ==========================================

@app.post("/auth/signup", response_model=Token, status_code=status.HTTP_201_CREATED)
def signup(user_in: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    existing = db.query(User).filter(User.email == user_in.email.lower().strip()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists."
        )

    # Hash password & create user
    hashed_pwd = hash_password(user_in.password)
    user = User(
        full_name=user_in.full_name.strip(),
        email=user_in.email.lower().strip(),
        password_hash=hashed_pwd,
        study_subject=user_in.study_subject or ""
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Generate JWT token
    token = create_access_token({"sub": str(user.id)})
    return Token(access_token=token, user=UserOut.model_validate(user))


@app.post("/auth/login", response_model=Token)
def login(login_in: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == login_in.email.lower().strip()).first()
    if not user or not verify_password(login_in.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password."
        )

    token = create_access_token({"sub": str(user.id)})
    return Token(access_token=token, user=UserOut.model_validate(user))


@app.get("/auth/me", response_model=UserOut)
def get_me(current_user: User = Depends(get_current_user)):
    return UserOut.model_validate(current_user)


@app.put("/auth/me", response_model=UserOut)
def update_profile(
    update_data: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Check email uniqueness if changing email
    if update_data.email and update_data.email.lower() != current_user.email:
        existing = db.query(User).filter(User.email == update_data.email.lower().strip()).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This email address is already in use."
            )
        current_user.email = update_data.email.lower().strip()

    if update_data.full_name is not None:
        current_user.full_name = update_data.full_name.strip()
    if update_data.study_subject is not None:
        current_user.study_subject = update_data.study_subject.strip()
    if update_data.university is not None:
        current_user.university = update_data.university.strip()
    if update_data.year_of_study is not None:
        current_user.year_of_study = update_data.year_of_study.strip()
    if update_data.learning_style is not None:
        current_user.learning_style = update_data.learning_style.strip()
    if update_data.preferred_language is not None:
        current_user.preferred_language = update_data.preferred_language.strip()
    if update_data.bio is not None:
        current_user.bio = update_data.bio.strip()
    if update_data.avatar_url is not None:
        current_user.avatar_url = update_data.avatar_url.strip()

    db.commit()
    db.refresh(current_user)
    return UserOut.model_validate(current_user)


@app.post("/auth/change-password")
def change_password(
    pwd_data: PasswordChange,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if not verify_password(pwd_data.current_password, current_user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password does not match."
        )

    if len(pwd_data.new_password) < 6:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be at least 6 characters long."
        )

    current_user.password_hash = hash_password(pwd_data.new_password)
    db.commit()
    return {"message": "Password updated successfully."}

# ==========================================
# Conversation History Endpoints
# ==========================================

@app.get("/conversations", response_model=List[ConversationOut])
def get_user_conversations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conversations = (
        db.query(Conversation)
        .filter(Conversation.user_id == current_user.id)
        .order_by(Conversation.created_at.desc())
        .all()
    )
    return [ConversationOut.model_validate(c) for c in conversations]


@app.post("/conversations", response_model=ConversationOut, status_code=status.HTTP_201_CREATED)
def create_conversation(
    conv_in: ConversationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = Conversation(
        user_id=current_user.id,
        title=conv_in.title or "New Chat"
    )
    db.add(conv)
    db.commit()
    db.refresh(conv)
    return ConversationOut.model_validate(conv)


@app.get("/conversations/{conv_id}", response_model=ConversationOut)
def get_conversation_detail(
    conv_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = (
        db.query(Conversation)
        .filter(Conversation.id == conv_id, Conversation.user_id == current_user.id)
        .first()
    )
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found.")
    return ConversationOut.model_validate(conv)


@app.delete("/conversations/{conv_id}")
def delete_conversation(
    conv_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = (
        db.query(Conversation)
        .filter(Conversation.id == conv_id, Conversation.user_id == current_user.id)
        .first()
    )
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found.")
    db.delete(conv)
    db.commit()
    return {"message": "Conversation deleted."}

# ==========================================
# Chat / AI Endpoint
# ==========================================

@app.post("/chat", response_model=ChatResponse)
def chat_endpoint(
    request: ChatRequest,
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Session = Depends(get_db)
):
    try:
        conversation_id = request.conversation_id
        active_conv = None

        # If user is logged in, look up the existing conversation
        if current_user and conversation_id:
            active_conv = db.query(Conversation).filter(
                Conversation.id == conversation_id,
                Conversation.user_id == current_user.id
            ).first()

        # Build context from previous conversation history if available
        history_messages = []
        if active_conv:
            past_db_messages = (
                db.query(Message)
                .filter(Message.conversation_id == active_conv.id)
                .order_by(Message.created_at.asc())
                .all()
            )
            for m in past_db_messages[-10:]:
                history_messages.append({"role": m.role, "content": m.content})

        incoming_messages = [msg.model_dump() for msg in request.messages]
        # Prepend history if incoming contains just the latest message
        if history_messages and len(incoming_messages) == 1:
            full_messages = history_messages + incoming_messages
        else:
            full_messages = incoming_messages

        reply = get_assistant_response(full_messages)
        if not reply or not reply.strip():
            reply = "I apologize, but I received an empty response. Please try asking again."

        # If user is logged in, persist to database
        if current_user:
            # Create conversation if none active or not found
            if not active_conv:
                last_user_msg = request.messages[-1].content if request.messages else "New Chat"
                title = (last_user_msg[:35] + "...") if len(last_user_msg) > 35 else last_user_msg
                active_conv = Conversation(
                    user_id=current_user.id,
                    title=title or "New Chat"
                )
                db.add(active_conv)
                db.commit()
                db.refresh(active_conv)

            conversation_id = active_conv.id

            # Save latest user message
            if request.messages:
                last_user_text = request.messages[-1].content
                user_record = Message(
                    conversation_id=conversation_id,
                    role="user",
                    content=last_user_text
                )
                db.add(user_record)

            # Save AI reply
            ai_record = Message(
                conversation_id=conversation_id,
                role="assistant",
                content=reply
            )
            db.add(ai_record)
            db.commit()

        return ChatResponse(response=reply, conversation_id=conversation_id)
    except Exception as e:
        logger.error(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
