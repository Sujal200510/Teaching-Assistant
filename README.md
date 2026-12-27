# SAGE — AI Teaching Assistant

**SAGE** is a full-stack AI-powered Teaching Assistant built with **React**, **FastAPI**, **MySQL**, and a **local LLM** served via **LM Studio**. It combines an interactive landing page, JWT-based user authentication, account management, and persistent multi-turn tutoring conversations.

---

## Features

- **Interactive AI Tutor (`/chat`):** Markdown-enabled chat interface powered by a local LLM through LM Studio's OpenAI-compatible API.
- **Persistent Conversations:** Users, conversation threads, and chat messages are stored in MySQL (`sage_db`) using SQLAlchemy ORM.
- **Authentication & Profiles:** Signup, login, profile updates, and password changes using bcrypt password hashing and JWT access tokens.
- **Automatic Database Setup:** Creates the `sage_db` database and required tables automatically on backend startup.
- **One-Click Windows Launcher:** `run_all.bat` launches both the FastAPI backend and Vite frontend together.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 5, React Router 7, `lucide-react`, `react-markdown`, `remark-gfm`, custom CSS |
| **Backend** | Python 3.10+, FastAPI, Uvicorn, SQLAlchemy 2, PyMySQL, Pydantic v2 |
| **Auth & Security** | PyJWT, `bcrypt`, `python-dotenv` |
| **Database** | MySQL (local via XAMPP) |
| **AI Inference** | Local LLM via LM Studio (`openai` Python SDK) |

---

## Project Structure

```text
Teaching-Assistant/
├── backend/
│   ├── agents/
│   │   └── tutor.py          # Tutor agent configuration
│   ├── app/
│   │   ├── main.py           # FastAPI entry point & API routes
│   │   ├── auth.py           # JWT generation/validation & bcrypt hashing
│   │   ├── config.py         # Environment variable loader
│   │   ├── database.py       # SQLAlchemy engine, session & DB init
│   │   ├── db_models.py      # ORM models (users, conversations, messages)
│   │   ├── schemas.py        # Pydantic request/response schemas
│   │   ├── llm.py            # LM Studio client wrapper
│   │   ├── assistant.py      # Assistant helper logic
│   │   ├── models.py         # Request/response model helpers
│   │   └── prompt.py         # System prompt configuration
│   ├── .env.example          # Environment variable template
│   └── requirements.txt      # Python dependencies
├── frontend/
│   ├── public/assets/        # Visual assets & branding images
│   ├── src/
│   │   ├── components/       # Landing page, chat UI, modals & account page
│   │   ├── context/          # AuthContext (JWT session state)
│   │   ├── App.jsx           # Application routing
│   │   ├── index.css         # Global styles
│   │   └── main.jsx          # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── HowToRun.md               # Step-by-step setup guide
├── PROJECT_SUMMARY.md        # Architecture overview
├── plan.md                   # Project notes & planned improvements
└── run_all.bat               # One-click Windows startup script
```

---

## Quick Start

### Prerequisites

- **XAMPP** (MySQL on port `3306`)
- **LM Studio** (Local Server on port `1234` with a loaded chat model)
- **Python 3.10+**
- **Node.js**

### 1. Configure Environment

Copy `backend/.env.example` to `backend/.env` and update values for your machine (especially `MODEL`, database credentials, and `JWT_SECRET`):

```bash
cp backend/.env.example backend/.env
```

On Windows PowerShell:

```powershell
Copy-Item backend\.env.example backend\.env
```

### 2. Start Services

1. Open **XAMPP Control Panel** and start **MySQL**.
2. Open **LM Studio**, load your model, and start the **Local Server** on port `1234`.

### 3. Run the App

**One-click (Windows):** Double-click `run_all.bat` in the project root.

**Or run manually:**

```bash
# Terminal 1 — Backend (http://127.0.0.1:8000)
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Terminal 2 — Frontend (http://localhost:3000)
cd frontend
npm install
npm run dev
```

For more details, see [HowToRun.md](HowToRun.md).

---

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health / welcome check |
| `POST` | `/auth/signup` | Register a new user account |
| `POST` | `/auth/login` | Authenticate and receive a JWT token |
| `GET` | `/auth/me` | Fetch the current user profile |
| `PUT` | `/auth/me` | Update the current user profile |
| `POST` | `/auth/change-password` | Change the current user's password |
| `GET` | `/conversations` | List the user's conversations |
| `POST` | `/conversations` | Create a new conversation |
| `GET` | `/conversations/{conv_id}` | Fetch a conversation with messages |
| `DELETE` | `/conversations/{conv_id}` | Delete a conversation |
| `POST` | `/chat` | Send a prompt to the AI tutor |
