# SAGE Teaching Assistant — Improvement, Bug Fix & Database Integration Plan

> Paste this whole file into your coding agent (Claude Code, Cursor, etc.) inside the
> `TEACHING ASSISATNT` project folder and ask it to implement section by section.

## 0. Current Architecture (as found)

- **Frontend:** React 18 + Vite, Tailwind (via CDN script), talks to backend at
  `http://localhost:8000`.
- **Backend:** Python FastAPI (`backend/app/main.py`), single `/chat` endpoint, forwards
  messages to an OpenAI-compatible LM Studio server (`backend/app/llm.py`, `config.py`).
- **Database:** **None.** No DB driver, no models, no persistence anywhere.
- **Auth:** **None.** Login/Signup modal is UI-only.

**Decision made:** Keep FastAPI as the one and only backend. Do **not** add PHP code.
Use **XAMPP purely as the MySQL server** (via its `mysqld` process + phpMyAdmin for
admin/inspection). FastAPI will connect to that MySQL instance directly using a Python
DB driver — no PHP layer, no duplicate backend logic.

---

## 1. Bugs Found (fix these first — before adding the database)

### 🔴 Bug 1 — Chat replies always show as broken/undefined
- **Where:** `frontend/src/components/Chatbot.jsx` (~line 145) and
  `frontend/src/components/ChatbotPage.jsx` (~line 145)
- **What:** Both read `data.reply` from the `/chat` response.
- **Reality:** `backend/app/models.py` defines `ChatResponse` with field `response`, and
  `main.py` returns `ChatResponse(response=reply)`. The JSON key is `response`, not `reply`.
- **Effect:** Every AI answer currently renders as `undefined` in the chat UI.
- **Fix:** Change `data.reply` → `data.response` in both files (2 occurrences total).

### 🔴 Bug 2 — Login/Signup form is fully fake
- **Where:** `frontend/src/components/Modal.jsx`
- **What:** `handleSubmit` just calls `setSubmitted(true)`. No network request, no
  validation against a real user, no session token stored anywhere.
- **Effect:** Anyone can "sign in" with any email/password combo; nothing is saved.

### 🔴 Bug 3 — Account Settings page is fully fake
- **Where:** `frontend/src/components/AccountPage.jsx`
- **What:** Profile data is hardcoded into `useState`. No `fetch` call exists in the
  entire file.
- **Effect:** Editing your profile "works" visually but nothing persists — refresh and
  it's gone.

### 🟠 Bug 4 — Invalid CORS configuration
- **Where:** `backend/app/main.py`
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,   # ⚠️ invalid combo with "*"
    ...
)
```
- **Why it matters:** Browsers reject `allow_credentials=True` combined with a wildcard
  origin. This will silently break cookie/session-based auth the moment you add real
  login. Must be fixed as part of the auth work (see §4).

### 🟡 Bug 5 (minor) — No request timeout/loading guard on double-submit
- The chat send button disables while `!input.trim()`, but nothing prevents rapid
  double-submits while a request is already in flight (no `isTyping` guard on the submit
  handler itself). Low priority, fix if time allows.

### 🟡 Improvement — Tailwind via CDN script
- **Where:** `frontend/index.html` (`<script src="https://cdn.tailwindcss.com">`)
- Tailwind's own docs say the CDN build is **not intended for production** (no purging =
  bigger bundle, no `tailwind.config.js` customization, slower). Recommend migrating to
  the proper PostCSS/Vite Tailwind setup before deployment. Not urgent for local dev.

---

## 2. Database Plan

### 2.1 Install & start XAMPP's MySQL
1. Install XAMPP if not already installed.
2. Open the **XAMPP Control Panel** → click **Start** next to **MySQL** (and Apache only
   if you want phpMyAdmin's web UI — FastAPI doesn't need Apache running).
3. Open `http://localhost/phpmyadmin` to confirm MySQL is reachable and to manage the DB
   visually.
4. Create a new database, e.g. `sage_db`.

### 2.2 Schema (minimum viable)

```sql
CREATE DATABASE IF NOT EXISTS sage_db;
USE sage_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    study_subject VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE conversations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) DEFAULT 'New Chat',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    conversation_id INT NOT NULL,
    role ENUM('user', 'assistant') NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
);
```

Run this either by pasting it into phpMyAdmin's SQL tab, or let the Python app create the
tables automatically at startup (see §3, `Base.metadata.create_all`).

### 2.3 Python → MySQL connectivity (the actual "PHP replacement")

Use **SQLAlchemy** (ORM) + **PyMySQL** (pure-Python MySQL driver — no compiler needed,
unlike `mysqlclient`, so it installs cleanly on Windows). This is the standard,
production-grade way to talk to MySQL from FastAPI — no PHP required.

Add to `backend/requirements.txt`:
```
sqlalchemy>=2.0.0
pymysql>=1.1.0
passlib[bcrypt]>=1.7.4
python-jose[cryptography]>=3.3.0
```

Add to `backend/.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=sage_db
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRE_MINUTES=1440
```
> XAMPP's default MySQL user is `root` with an **empty password**. Change this once you
> set a real password in phpMyAdmin's User Accounts tab.

---

## 3. New Backend Files To Create

Ask your agent to create these under `backend/app/`:

### `database.py`
- Creates the SQLAlchemy `engine` using a `mysql+pymysql://` connection string built
  from the `.env` vars above.
- Defines `SessionLocal` and a `get_db()` FastAPI dependency (yield/close pattern).
- Calls `Base.metadata.create_all(bind=engine)` on import so tables are created
  automatically the first time the server starts (or use Alembic migrations later for a
  more robust setup).

### `db_models.py`
- SQLAlchemy ORM classes `User`, `Conversation`, `Message` mirroring the schema in §2.2.

### `schemas.py` (or extend existing `models.py`)
- Pydantic request/response schemas: `UserCreate`, `UserLogin`, `UserOut`, `Token`.

### `auth.py`
- `hash_password()` / `verify_password()` using `passlib.hash.bcrypt`.
- `create_access_token()` / `decode_access_token()` using `python-jose` and the
  `JWT_SECRET` from `.env`.
- A `get_current_user()` FastAPI dependency that reads the `Authorization: Bearer <token>`
  header, decodes it, and loads the user from the DB — used to protect routes.

### New routes in `main.py` (or a new `routers/auth.py` included via `app.include_router`)
- `POST /auth/signup` — validates `UserCreate`, checks email uniqueness, hashes password,
  inserts row, returns a JWT.
- `POST /auth/login` — verifies email + password, returns a JWT on success (401 on
  failure).
- `GET /auth/me` — protected route, returns the current user's profile (backs the
  Account Settings page).
- `PUT /auth/me` — protected route, updates profile fields (name, study_subject).
- Optionally: `GET/POST /conversations` and `GET/POST /conversations/{id}/messages` to
  persist chat history per logged-in user instead of losing it on refresh.

### CORS fix in `main.py`
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # explicit origin, not "*"
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 4. Frontend Changes To Make

1. **Fix Bug 1** — `data.reply` → `data.response` in `Chatbot.jsx` and
   `ChatbotPage.jsx`.
2. **`Modal.jsx`** — wire `handleSubmit` to `POST http://localhost:8000/auth/signup` or
   `/auth/login` depending on `activeTab`. On success, store the returned JWT (e.g. in
   React context or `sessionStorage`) and only then show the success screen. Show a real
   error message on failure (wrong password, duplicate email) instead of always
   "succeeding".
3. **`AccountPage.jsx`** — on mount, `GET /auth/me` (with the stored token in the
   `Authorization` header) to populate `profile` state instead of hardcoding it. On save,
   `PUT /auth/me`.
4. **Global auth state** — introduce a small `AuthContext` (or lift state into `App.jsx`)
   so the Navbar/Chatbot/AccountPage all know whether a user is logged in, and can attach
   the JWT to requests.
5. **Protect the chatbot (optional)** — decide whether anonymous users can chat, or
   whether `/chat` should require login so replies can be saved to `conversations` /
   `messages` under that user.

---

## 5. Suggested Implementation Order

1. Fix Bug 1 (`data.reply` → `data.response`) — instant win, chat starts working today.
2. Start XAMPP MySQL, create `sage_db` via phpMyAdmin.
3. Add `database.py`, `db_models.py`, update `requirements.txt`, update `.env`.
4. Add `auth.py` + `/auth/signup`, `/auth/login`, `/auth/me` routes. Test with
   `curl`/Postman before touching the frontend.
5. Fix CORS (Bug 4).
6. Wire `Modal.jsx` to real signup/login.
7. Wire `AccountPage.jsx` to real profile GET/PUT.
8. (Optional) Add conversation/message persistence and load chat history on login.
9. (Optional, later) Move off the Tailwind CDN script to a proper build for production.

---

## 6. Quick Reference — Commands

```bash
# Backend
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Frontend
cd frontend
npm install
npm run dev
```

XAMPP: open Control Panel → Start **MySQL** (Apache optional, only needed for
phpMyAdmin's UI). No PHP code runs in this project — XAMPP is only the MySQL server.
