#!/usr/bin/env bash
# exit on error
set -o errexit

echo "Starting build process..."

# 1. Install Python dependencies
echo "Installing Python dependencies..."
pip install -r GUI/backend/requirements.txt

# 2. Install Node.js for frontend build
echo "Installing Node.js..."
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash

# Load nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

echo "Installing Node 18..."
nvm install 18
nvm use 18

# 3. Build React Frontend
echo "Building React frontend..."
cd GUI/frontend
npm install
npm run build
cd ../..

echo "Build process completed successfully!"
