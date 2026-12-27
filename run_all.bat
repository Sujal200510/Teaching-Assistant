@echo off
title Starting SAGE AI Teaching Assistant...

echo ===================================================
echo   Starting SAGE AI Teaching Assistant
echo ===================================================
echo.
echo Please ensure:
echo   1. XAMPP MySQL is started in XAMPP Control Panel.
echo   2. LM Studio Local Server is running on port 1234.
echo.
echo Starting Backend (FastAPI on Port 8000)...
start "SAGE Backend (Port 8000)" cmd /k "cd /d "%~dp0backend" && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

echo Starting Frontend (React + Vite on Port 3000)...
start "SAGE Frontend (Port 3000)" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo ===================================================
echo   SAGE services launched!
echo   Open your browser at: http://localhost:3000/
echo ===================================================
timeout /t 5 >nul
start http://localhost:3000/
