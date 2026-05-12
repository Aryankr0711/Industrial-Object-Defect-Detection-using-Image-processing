# 🚀 Complete Installation & Running Guide

## System Requirements

- **Python**: 3.8 or higher
- **Node.js**: 14 or higher
- **npm**: 6 or higher
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 500MB minimum

---

## ⚡ Quick Start (5 minutes)

### In Terminal 1 - Backend Setup & Run

```bash
# Navigate to backend folder
cd GUI/backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start Flask server
python app.py
```

✅ Backend will start on: **http://localhost:5000**

### In Terminal 2 - Frontend Setup & Run

```bash
# Navigate to frontend folder
cd GUI/frontend

# Install dependencies
npm install

# Start React development server
npm start
```

✅ Frontend will open: **http://localhost:3000**

---

## 📋 Detailed Installation Guide

### Step 1: Python Backend Installation

#### 1.1 Install Python (if not already installed)

**Windows:**
- Download from https://www.python.org/downloads/
- Run installer
- ✅ Check "Add Python to PATH"

**macOS:**
```bash
brew install python3
```

**Linux (Ubuntu):**
```bash
sudo apt-get install python3 python3-pip
```

#### 1.2 Verify Python Installation

```bash
python --version
# Should show: Python 3.8.x or higher
```

#### 1.3 Navigate to Backend

```bash
cd GUI/backend
```

#### 1.4 Create Virtual Environment

```bash
python -m venv venv
```

#### 1.5 Activate Virtual Environment

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

You should see `(venv)` at the start of your terminal line.

#### 1.6 Install Backend Dependencies

```bash
pip install -r requirements.txt
```

This installs:
- Flask (Web framework)
- Flask-CORS (Cross-Origin support)
- OpenCV (Image processing)
- NumPy (Numerical computing)
- Pillow (Image handling)

#### 1.7 Verify Installation

```bash
python -c "import flask, cv2, numpy; print('✅ All backend dependencies installed!')"
```

#### 1.8 Run Backend Server

```bash
python app.py
```

Expected output:
```
╔════════════════════════════════════════════════════════════╗
║  Industrial Defect Detection Backend - Flask Server       ║
╚════════════════════════════════════════════════════════════╝

Starting server on http://localhost:5000
CORS enabled for frontend communication

Available endpoints:
  GET  /api/health           - Health check
  GET  /api/info             - Project information
  GET  /api/thresholds       - Classification thresholds
  GET  /api/sample-images    - Sample OK and NOT OK images
  POST /api/classify         - Classify uploaded image
```

✅ **Backend is running!** Keep this terminal open.

---

### Step 2: Node.js & React Frontend Installation

#### 2.1 Install Node.js (if not already installed)

**Windows/macOS:**
- Download from https://nodejs.org/ (LTS version)
- Run installer

**Linux (Ubuntu):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### 2.2 Verify Node Installation

```bash
node --version
npm --version
# Should show: v14.x.x or higher
```

#### 2.3 Navigate to Frontend

**In a new terminal:**

```bash
cd GUI/frontend
```

#### 2.4 Install Frontend Dependencies

```bash
npm install
```

This will:
- Create `node_modules/` folder
- Download all React and UI dependencies
- Generate `package-lock.json`

Takes ~2-3 minutes (one-time)

#### 2.5 Verify Installation

```bash
npm list react
# Should show react version
```

#### 2.6 Start Frontend Development Server

```bash
npm start
```

Expected output:
```
Compiled successfully!

You can now view defect-detection-gui in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

✅ **Frontend is running!** Browser should auto-open.

---

## 🎯 First Test

1. **Check Backend Health**
   ```bash
   curl http://localhost:5000/api/health
   # Response: {"status":"healthy","service":"defect_detection_backend"}
   ```

2. **Check Frontend**
   - Browser should show: "Industrial Defect Detection" header
   - "About" tab should be active
   - Sample images should be visible

3. **Test Classification**
   - Click "Test" tab
   - Upload an image (or use sample images)
   - Click "Classify Image"
   - Should see result (OK or NOT OK)

---

## 🔧 Stopping & Starting

### Stop Services

**Backend (Terminal 1):**
```bash
# Press Ctrl+C
```

**Frontend (Terminal 2):**
```bash
# Press Ctrl+C
```

### Restart Services

**Backend:**
```bash
cd GUI/backend
source venv/bin/activate  # (or venv\Scripts\activate on Windows)
python app.py
```

**Frontend:**
```bash
cd GUI/frontend
npm start
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "Python not found"
**Solution:**
- Ensure Python is installed and added to PATH
- Restart terminal after installation
- Use `python3` instead of `python` on some systems

### Issue 2: "port 5000 already in use"
**Solution:**
```bash
# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue 3: "port 3000 already in use"
**Solution:**
```bash
# Windows
$env:PORT=3001
npm start

# macOS/Linux
PORT=3001 npm start
```

### Issue 4: "ModuleNotFoundError: No module named 'cv2'"
**Solution:**
```bash
# Activate virtual environment first, then:
pip install --upgrade opencv-python
```

### Issue 5: "npm ERR! code ENOENT"
**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue 6: "Backend connection refused"
**Solution:**
1. Ensure backend terminal shows server running
2. Check backend URL: `http://localhost:5000/api/health`
3. Verify no firewall blocking localhost access

---

## 📊 Directory Structure After Installation

```
GUI/
├── backend/
│   ├── venv/                   # Virtual environment (created by you)
│   ├── uploads/                # Image uploads (created by system)
│   ├── final.py                # Classification logic
│   ├── app.py                  # Flask server
│   ├── requirements.txt         # Dependencies
│   ├── SETUP.md                # Backend guide
│   └── __pycache__/            # Cache (auto-created)
├── frontend/
│   ├── node_modules/           # Dependencies (created by npm install)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── package-lock.json       # Lock file (auto-created)
│   ├── SETUP.md                # Frontend guide
│   └── .gitignore
├── Public/
│   ├── Ok.jpeg                 # Sample image (good)
│   └── Not Ok.jpeg             # Sample image (defect)
├── README.md                   # Main documentation
└── .gitignore                  # Git ignore rules
```

---

## 🎨 Using the Application

### About Tab
1. Read introduction and why defect detection matters
2. View sample OK and NOT OK images
3. Understand the processing pipeline
4. Learn how to use the system

### Test Tab
1. **Upload Image**: Drag & drop or click to upload
2. **Classify**: Click "Classify Image" button
3. **View Results**: See OK/NOT OK with metrics
4. **Visualize**: Click "Visualize Processing Steps"
5. **Navigate**: Use < > buttons to see each step
6. **Download**: Save any step image

---

## 📈 Performance Tips

### Backend Optimization
- Images over 1000px are auto-resized
- Maximum file size: 50MB
- Classification time: ~500ms

### Frontend Optimization
- React production build: `npm run build`
- Smaller bundle size for deployment
- CSS minified automatically

---

## 🚀 Production Deployment

### Backend (using Gunicorn)
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (build for production)
```bash
npm run build
# Deploy 'build/' folder to web server
```

### Environment Variables
Create `.env` files for production settings.

---

## ✅ Verification Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 14+ installed
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Backend running on localhost:5000
- [ ] Frontend running on localhost:3000
- [ ] Backend health check passes
- [ ] Sample images visible in About tab
- [ ] Can upload and classify images
- [ ] Visualization modal works

---

## 📞 Getting Help

1. **Check logs**: Look at terminal output for errors
2. **Read setup guides**: See `backend/SETUP.md` and `frontend/SETUP.md`
3. **Browser console**: Press F12 for JavaScript errors
4. **Network tab**: Check API calls in browser DevTools
5. **Verify ports**: Ensure 3000 and 5000 are free

---

## 🎉 You're Ready!

Your Industrial Defect Detection System is now running!

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000
- **Documentation**: Check README.md

**Next Steps:**
1. Upload test images
2. Test the classification
3. Explore the visualization pipeline
4. Adjust thresholds if needed

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**System**: Industrial Defect Detection - Edge Smoothness Analysis
