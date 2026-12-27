# 🚀 How to Run SAGE (Your AI Teaching Assistant)

Welcome! This guide will help you run the SAGE app on your computer.

## What You Need
1. **XAMPP**: For MySQL database persistence (download from [apachefriends.org](https://www.apachefriends.org/)).
2. **Python 3.10+**: For the FastAPI backend.
3. **Node.js**: For the React frontend.
4. **LM Studio**: For local AI model inference (download from [lmstudio.ai](https://lmstudio.ai/)).

---

## ⚡ Option A: One-Click Start (Easiest)
Once MySQL in XAMPP and LM Studio Local Server are running:
Double-click **`run_all.bat`** in the project folder. It will launch both the FastAPI backend and Vite frontend automatically and open your browser!

---

## 🛠 Option B: Manual Start (Step-by-Step)

### Step 1: Start MySQL Database (XAMPP)
1. Open the **XAMPP Control Panel**.
2. Click **Start** next to **MySQL** (Apache is optional, only needed if you want phpMyAdmin's web UI).
3. The app automatically creates the `sage_db` database and all required tables on startup.

---

## Step 2: Start the AI (LM Studio)
1. Open **LM Studio**.
2. Download and load your preferred model (e.g. `qwen3-4b-thinking`).
3. Click on the **Local Server** icon (↔ on the left menu).
4. Click **Start Server** on port 1234.

---

## Step 3: Start the Backend (FastAPI + Python)
1. Open a terminal or command prompt.
2. Go into the `backend` folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   ```bash
   python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
   ```
*(You will see "Application startup complete" and "Database initialized successfully".)*

---

## Step 4: Start the Frontend (React + Vite)
1. Open a **new** terminal window.
2. Go into the `frontend` folder:
   ```bash
   cd frontend
   ```
3. Install packages:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## Step 5: Open the App! 🎉
Open your browser at `http://localhost:3000/`.

- **Sign Up / Log In**: Use the "Log In" button or modal to create an account or sign in.
- **Persistent Chat**: Conversations are saved directly into your MySQL database.
- **Account Settings**: Update your profile, learning preferences, and avatar.
