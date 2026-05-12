# Backend Setup Guide

## Step-by-Step Installation

### 1. Create Python Virtual Environment (Recommended)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Verify Installation

```bash
python -c "import cv2; import flask; import numpy; print('All dependencies installed!')"
```

### 4. Run the Server

```bash
python app.py
```

You should see:
```
╔════════════════════════════════════════════════════════════╗
║  Industrial Defect Detection Backend - Flask Server       ║
╚════════════════════════════════════════════════════════════╝

Starting server on http://localhost:5000
CORS enabled for frontend communication
```

### 5. Test the Backend

```bash
# In another terminal, test health endpoint
curl http://localhost:5000/api/health

# Expected response:
# {"status":"healthy","service":"defect_detection_backend"}
```

## Troubleshooting

### OpenCV Installation Issues

If `pip install opencv-python` fails:

**Windows:**
```bash
pip install --upgrade pip
pip install opencv-python-headless
```

**macOS:**
```bash
brew install python3
pip3 install opencv-python
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install python3-opencv
pip install opencv-python
```

### Port Already in Use

If port 5000 is already in use:

**Windows (PowerShell):**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
```

**macOS/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

Or modify port in `app.py`:
```python
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=8000)  # Use port 8000
```

### PIL/Pillow Issues

```bash
pip install --upgrade Pillow
```

## Environment Variables (Optional)

Create a `.env` file in backend folder:

```
FLASK_ENV=development
FLASK_DEBUG=1
MAX_CONTENT_LENGTH=52428800
CORS_ORIGINS=http://localhost:3000
```

## API Testing with Postman

1. **Health Check**
   - Method: GET
   - URL: http://localhost:5000/api/health

2. **Get Thresholds**
   - Method: GET
   - URL: http://localhost:5000/api/thresholds

3. **Classify Image**
   - Method: POST
   - URL: http://localhost:5000/api/classify
   - Body: form-data with key "image" (file upload)
   - Expected Response: JSON with classification and visualizations

## Performance Optimization

### For Large Images
```python
# In final.py, add image resizing
if img_bgr.shape[0] > 1000 or img_bgr.shape[1] > 1000:
    scale = 1000 / max(img_bgr.shape[0], img_bgr.shape[1])
    img_bgr = cv2.resize(img_bgr, None, fx=scale, fy=scale)
```

### For Multiple Concurrent Requests
Use Gunicorn with multiple workers:
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Database Setup (Future Enhancement)

For storing classification history:
```bash
pip install Flask-SQLAlchemy
pip install python-dotenv
```

---

**Backend Ready!** Now set up the frontend.
