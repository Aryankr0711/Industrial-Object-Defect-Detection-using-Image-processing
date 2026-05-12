@echo off
REM Industrial Defect Detection System - Quick Start Script for Windows
REM This script will start both backend and frontend servers

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║   Industrial Defect Detection System - Quick Start         ║
echo ║   Edge Smoothness Defect Detection                         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)

REM Check if Node is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Python found: 
python --version
echo.
echo ✅ Node.js found:
node --version
echo.

REM Start Backend
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo Starting Backend Server...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

cd backend

REM Check if venv exists
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies if needed
pip show flask >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing backend dependencies...
    pip install -r requirements.txt
)

echo.
echo Starting Flask server on http://localhost:5000
echo Keep this window open while using the application
echo.

start cmd /k "python app.py"

REM Wait a bit for backend to start
timeout /t 3 >nul

REM Navigate to frontend
cd ..\frontend

REM Start Frontend
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo Starting Frontend Server...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

REM Check if node_modules exists
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
)

echo.
echo Starting React development server on http://localhost:3000
echo Browser will open automatically
echo.

start cmd /k "npm start"

echo.
echo ✅ System started!
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo To stop the application:
echo   1. Close both terminal windows
echo   2. Or press Ctrl+C in each window
echo.
pause
