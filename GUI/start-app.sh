#!/bin/bash

# Industrial Defect Detection System - Quick Start Script for macOS/Linux
# This script will start both backend and frontend servers

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║   Industrial Defect Detection System - Quick Start         ║"
echo "║   Edge Smoothness Defect Detection                         ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 is not installed"
    echo "Please install Python from https://www.python.org/"
    exit 1
fi

# Check if Node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Python found:"
python3 --version
echo ""
echo "✅ Node.js found:"
node --version
echo ""

# Start Backend
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Starting Backend Server..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies if needed
python3 -c "import flask" 2>/dev/null || {
    echo "Installing backend dependencies..."
    pip install -r requirements.txt
}

echo ""
echo "Starting Flask server on http://localhost:5000"
echo ""

# Start backend in background
python3 app.py &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Navigate to frontend
cd ../frontend

# Start Frontend
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Starting Frontend Server..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

echo ""
echo "Starting React development server on http://localhost:3000"
echo ""

# Start frontend
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ System started!"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "To stop the application, press Ctrl+C"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
