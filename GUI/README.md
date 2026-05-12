# Industrial Defect Detection System - GUI

A professional 3D web-based interface for automated defect detection in circular industrial components using edge smoothness analysis.

## 📋 Project Overview

This system combines:
- **Backend**: Flask API for image processing and classification
- **Frontend**: React with Framer Motion for 3D animations
- **Processing**: Advanced image processing pipeline using OpenCV
- **Classification**: Machine learning metrics for defect detection

## 🏗️ Architecture

```
GUI/
├── backend/
│   ├── final.py          # Core defect detection logic
│   ├── app.py            # Flask API server
│   ├── requirements.txt   # Python dependencies
│   └── uploads/          # Temporary image uploads
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Header.css
│   │   │   ├── Footer.js
│   │   │   ├── Footer.css
│   │   │   ├── AboutTab.js
│   │   │   ├── AboutTab.css
│   │   │   ├── TestTab.js
│   │   │   ├── TestTab.css
│   │   │   ├── VisualizationModal.js
│   │   │   └── VisualizationModal.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── node_modules/
└── Public/
    ├── Ok.jpeg           # Sample OK component image
    └── Not Ok.jpeg       # Sample NOT OK component image
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 14+ and npm
- Git

### Backend Setup

1. **Install Python Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Start Flask Server**
   ```bash
   python app.py
   ```
   
   The backend will start on `http://localhost:5000`

### Frontend Setup

1. **Install Node Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start React Development Server**
   ```bash
   npm start
   ```
   
   The frontend will open at `http://localhost:3000`

## 📱 Features

### About Tab
- **Why Defect Detection Matters**: Financial impact, safety risks, reputation protection, efficiency gains
- **Sample Images**: Visual comparison of OK vs NOT OK components
- **Processing Pipeline**: 7-step process explanation
- **How to Use**: Quick start guide
- **Technical Specs**: Algorithm and method details

### Test Tab
- **Image Upload**: Drag & drop or click to upload
- **Real-time Classification**: Instant OK/NOT OK result
- **Detailed Metrics**:
  - Relative Max Spike
  - Standard Deviation (pixels)
  - Convexity Ratio
  - Hull Defect Depth
- **Processing Visualization**: 8-step image processing pipeline
- **Image Navigation**: View each step with < > buttons
- **Download**: Save any processing step image
- **Step Counter**: X/Y format showing progress

## 🔧 API Endpoints

### GET `/api/health`
Health check endpoint

### GET `/api/info`
Project information

### GET `/api/thresholds`
Classification thresholds

### GET `/api/sample-images`
Retrieve sample OK and NOT OK images

### POST `/api/classify`
Classify an uploaded image
- **Input**: multipart/form-data with 'image' field
- **Output**: JSON with classification result and visualizations

## 🎨 Design Features

- **3D Animations**: Rotating cube logo, floating orbs, smooth transitions
- **Professional UI**: Dark theme with cyan/blue accent colors
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Feedback**: Loading states and error handling
- **Beautiful Visualizations**: Modal with step-by-step image display

## 📊 Processing Pipeline

1. **Image Loading & CLAHE**: Enhance contrast adaptively
2. **Bilateral Filtering**: Remove noise while preserving edges
3. **Gaussian Blur**: Smooth the image (9×9 kernel)
4. **Otsu Thresholding**: Create binary mask
5. **Morphological Operations**: Fill holes and remove noise
6. **Contour Detection**: Extract object boundary
7. **Circle Fitting**: Fit reference circle to object
8. **Feature Extraction**: Calculate defect metrics

## 🎯 Classification Logic

The system classifies components as "OK" or "NOT OK" using 4 metrics (OR logic):

| Metric | Threshold | Description |
|--------|-----------|-------------|
| Relative Max Spike | 0.0515 | Max radial spike / radius |
| Std Deviation | 1.65 px | Standard deviation of radial deviations |
| Convexity Ratio | 1.0724 | Perimeter / hull perimeter |
| Hull Defect | 0.0332 | Deepest concavity / radius |

A component is flagged as "NOT OK" if ANY metric exceeds its threshold.

## 🔐 Configuration

Backend configuration in `backend/final.py`:

```python
REL_MAX_THRESH = 0.0515       # Relative max spike
STD_DEV_THRESH = 1.65         # Std deviation (px)
CONVEX_THRESH = 1.0724        # Convexity ratio
HULL_DEF_THRESH = 0.0332      # Hull defect depth
```

Frontend configuration in `frontend/src/` - modify API URLs if needed:

```javascript
const response = await axios.post('http://localhost:5000/api/classify', ...)
```

## 📁 File Upload

- **Max Size**: 50MB
- **Allowed Formats**: PNG, JPG, JPEG, GIF, BMP, TIFF
- **Storage**: Temporary storage in `backend/uploads/`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Flask (port 5000)
lsof -i :5000
kill -9 <PID>

# React (port 3000)
lsof -i :3000
kill -9 <PID>
```

### CORS Errors
Ensure Flask-CORS is installed and imported in `backend/app.py`

### Image Processing Errors
- Check image format and size
- Ensure image contains a circular component
- Verify image quality is sufficient

## 📈 Performance

- **Classification Time**: ~500ms per image
- **Memory Usage**: ~100MB for typical image
- **Concurrent Requests**: Handles multiple uploads

## 🚀 Production Deployment

For production deployment:

1. **Backend**:
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

2. **Frontend**:
   ```bash
   npm run build
   # Deploy 'build' folder to web server
   ```

3. **CORS**: Update CORS settings for production domain
4. **SSL/TLS**: Enable HTTPS
5. **Environment Variables**: Use `.env` files

## 📝 License

Industrial Defect Detection System © 2024

## 👨‍💻 Development

### Local Development Commands

```bash
# Terminal 1: Backend
cd backend
python app.py

# Terminal 2: Frontend
cd frontend
npm start
```

### Browser DevTools
- React Developer Tools
- Redux DevTools (if using Redux)
- Network tab for API debugging

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review backend logs in terminal
3. Check browser console for frontend errors
4. Verify all dependencies are installed

---

**System**: Industrial Defect Object Classification System  
**Title**: Edge Smoothness Defect Detection  
**Version**: 1.0.0  
**Last Updated**: 2024
