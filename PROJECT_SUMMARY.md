# SAGE - AI Teaching Assistant: Project Overview

## Overview
SAGE is an AI-powered Teaching Assistant application designed to provide interactive learning support. The project is split into a React-based frontend and a Python FastAPI backend that interfaces with a local LLM via LM Studio. 

## Technology Stack
- **Frontend:** React 18 + Vite, Tailwind CSS
- **Backend:** Python FastAPI
- **Database:** MySQL (hosted locally via XAMPP) with SQLAlchemy ORM
- **Authentication:** JWT (JSON Web Tokens)
- **AI Integration:** LM Studio local server

## Architecture Flow
1. **User Interaction:** Users interact with the React frontend running on `http://localhost:3000`.
2. **API Layer:** The frontend sends HTTP requests to the FastAPI backend running on `http://localhost:8000`.
3. **Authentication:** User signup, login, and profile management are handled by the backend, generating JWT tokens for secure sessions.
4. **AI Inference:** Chat prompts are formatted by the backend and forwarded to a locally running AI model hosted in LM Studio.
5. **Database:** All users, conversation threads, and individual messages are persisted securely in the MySQL database (`sage_db`).

## Project Structure
```text
TEACHING ASSISATNT/
├── backend/                  # Python FastAPI Backend
│   ├── app/
│   │   ├── main.py           # Application entry point and API routes
│   │   ├── auth.py           # Authentication logic (JWT, password hashing)
│   │   ├── database.py       # SQLAlchemy engine and session setup
│   │   ├── db_models.py      # SQLAlchemy ORM definitions (Users, Conversations)
│   │   ├── schemas.py        # Pydantic schemas for request/response validation
│   │   ├── llm.py            # Interaction logic with LM Studio
│   │   ├── assistant.py      # AI/LLM wrapper and prompt configuration
│   │   └── config.py         # Configuration handling (env vars)
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Backend environment variables
├── frontend/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── App.jsx           # Main application routing
│   │   ├── index.css         # Global styles
│   │   ├── context/          # React contexts (e.g., Auth state)
│   │   └── components/       # UI Components
│   │       ├── ChatbotPage.jsx # Main chatbot interface
│   │       ├── AccountPage.jsx # User profile management
│   │       ├── Navbar.jsx      # Navigation header
│   │       ├── Modal.jsx       # Authentication modal
│   │       └── ... (Hero, Footer, Reviews, AcademicSuite, etc.)
│   ├── index.html            # Entry HTML file
│   ├── package.json          # Node dependencies and scripts
│   └── vite.config.js        # Vite bundler configuration
├── HowToRun.md               # Detailed execution instructions
├── plan.md                   # Technical debt and improvement plans
└── run_all.bat               # Batch script for one-click startup
```

## Setup & Execution
*(For detailed steps, refer to `HowToRun.md`)*

1. Start **MySQL** via the XAMPP Control Panel.
2. Load a model and start the **Local Server** in LM Studio (port `1234`).
3. Run the application:
   - **One-Click Start:** Execute `run_all.bat` in the project root.
   - **Manual Start:** 
     - Backend: `cd backend` -> `pip install -r requirements.txt` -> `python -m uvicorn app.main:app --reload`
     - Frontend: `cd frontend` -> `npm install` -> `npm run dev`
