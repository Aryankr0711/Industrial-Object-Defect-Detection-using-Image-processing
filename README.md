<div align="center">

# Industrial Defect Detection
### Edge Smoothness Analysis System

[![Python](https://img.shields.io/badge/Python-3.8%2B-blue?style=flat-square&logo=python)](https://www.python.org/)
[![OpenCV](https://img.shields.io/badge/OpenCV-4.x-green?style=flat-square&logo=opencv)](https://opencv.org/)
[![Flask](https://img.shields.io/badge/Flask-2.x-black?style=flat-square&logo=flask)](https://flask.palletsprojects.com/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

> A classical image processing pipeline for automated binary classification of industrial components as **OK** or **NOT OK** — built entirely without ML/DL frameworks.

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Sample Classification](#-sample-classification)
- [Pipeline Architecture](#-pipeline-architecture)
- [Feature Extraction](#-feature-extraction)
- [Classification Logic](#-classification-logic)
- [Results](#-results)
- [Sample Output](#-sample-output)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [GUI Usage](#-gui-usage)
- [Tech Stack](#-tech-stack)

---

## 🔍 Overview

This project implements a fully **classical computer vision pipeline** to detect manufacturing defects in industrial components (circular/ring-shaped parts). The system analyses boundary smoothness, contour geometry, and surface regularity to classify each component without relying on any machine learning or deep learning framework.

**Key design principles:**
- ✅ No ML/DL — pure OpenCV-based image processing
- ✅ Physically motivated features (radial deviation, circularity, convexity)
- ✅ Transparent, step-by-step visualization of every processing stage
- ✅ Full-stack interactive GUI (Flask backend + React frontend)
- ✅ Leakage-free threshold calibration

---

## 🖼️ Sample Classification

| ✅ OK Component | ❌ NOT OK Component |
|:-:|:-:|
| <img src="docs/Ok.jpeg" alt="OK Component" width="350"/> | <img src="docs/Not_Ok.jpeg" alt="NOT OK Component" width="350"/> |
| Smooth, uniform circular boundary | Irregular edges, surface distortions, boundary deviations |

---

## ⚙️ Pipeline Architecture

The detection pipeline consists of **7 sequential stages**, each designed to progressively extract and isolate the geometric signature of the component boundary:

```
Input Image
     │
     ▼
┌─────────────────────────┐
│  1. CLAHE Enhancement   │  ← Adaptive histogram equalization for contrast boost
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  2. Bilateral Filter    │  ← Noise removal while preserving edges
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  3. Otsu Thresholding   │  ← Automatic global binarization
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  4. Morphological Ops   │  ← Close holes → Open noise blobs
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  5. Contour Extraction  │  ← Find largest contour = component boundary
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  6. Feature Calculation │  ← Radial deviation, circularity, convexity, hull defects
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  7. Classification      │  ← Threshold-based OK / NOT OK decision
└─────────────────────────┘
```

### Stage Details

| Stage | Technique | Purpose |
|-------|-----------|---------|
| **1. CLAHE** | Contrast Limited Adaptive Histogram Equalization | Normalizes lighting inconsistencies across images |
| **2. Bilateral Filter** | Edge-preserving smoothing (d=9, σ=75) | Removes high-frequency noise without blurring boundaries |
| **3. Otsu Threshold** | Global automatic binarization | Separates component foreground from background |
| **4. Morphological Ops** | Closing (5×5 kernel) → Opening (3×3 kernel) | Fills internal holes, removes spurious blobs |
| **5. Contour Extraction** | `cv2.findContours` + largest contour selection | Isolates the primary object boundary |
| **6. Feature Calculation** | Geometric + statistical analysis | Quantifies boundary smoothness and shape regularity |
| **7. Classification** | Threshold comparison | Final binary decision |

---

## 📐 Feature Extraction

Three physically motivated feature groups are computed from the extracted contour:

### 1. Radial Deviation Analysis
The centroid of the contour is computed, and the **Euclidean distance from each boundary point to the centroid** is measured. For a perfect circle, all radii are identical.

- **Mean Radial Distance** (`r_mean`) — average boundary-to-centroid distance  
- **Radial Standard Deviation** (`r_std`) — spread of radial distances; high values indicate jagged edges  
- **Normalised Radial Std** (`r_std / r_mean`) — scale-invariant irregularity measure

### 2. Shape Metrics
- **Circularity** = `4π × Area / Perimeter²`  
  → Ranges 0–1; a perfect circle = 1.0; defective components score significantly lower
- **Convexity** = `Contour Area / Convex Hull Area`  
  → Measures how "filled" the shape is; concavities from defects reduce this score

### 3. Convex Hull Defect Analysis
- **Number of Hull Defects** — counts significant indentations in the boundary  
- **Max Defect Depth** — deepest single defect measured perpendicular to the hull  
- Combined defect score flags components with sharp, deep boundary intrusions

---

## 🎯 Classification Logic

Each image is evaluated against **calibrated thresholds** derived from the training data distribution. A component is classified as **NOT OK** if any of the following conditions are met:

```python
NOT OK  ←→  (r_std_normalized > threshold_radial)
         OR (circularity       < threshold_circularity)
         OR (convexity         < threshold_convexity)
         OR (hull_defect_score > threshold_defects)
```

Thresholds are determined empirically on the training split without leakage into the test set.

---

## 📊 Results

Evaluated on a **balanced test set** of 400 images (200 OK + 200 NOT OK):

| Metric | Value |
|--------|-------|
| **Accuracy** | 86.75% |
| **Precision (Defect)** | 90.16% |
| **Recall (Defect Catch Rate)** | 82.50% |
| **Specificity (OK Catch Rate)** | 91.00% |
| **F1 Score** | 86.16% |

**Interpretation:**
- **90.16% Precision** — when the system flags a defect, it is correct 9 out of 10 times (very low false alarm rate)
- **82.50% Recall** — captures 4 out of every 5 actual defective components
- **91.00% Specificity** — correctly passes 91% of genuinely good components
- **86.75% Accuracy** — overall strong performance using only classical image processing

> The high precision-specificity balance ensures the system does not over-reject good parts, making it suitable for real production-line use.

---

## 🖥️ Sample Output

The pipeline generates a complete step-by-step visualization for every processed image:

<img src="docs/Sample_output.png" alt="Sample Pipeline Output" width="100%"/>

*Each panel shows a different stage: original image → CLAHE → bilateral filter → binary mask → morphological result → contour overlay → final classification with computed metrics.*

---

## 📁 Project Structure

```
DSIP_Project_Defect_Detection/
│
├── 📓 Defect_Detection_Pipeline.ipynb      # Full pipeline development notebook
├── 📓 Edge_Smoothness_Defect_Detection.ipynb  # Edge-focused analysis notebook
├── 🖼️  Sample_output.png                   # Pipeline visualization example
├── 📄 explanation.docx                     # Detailed technical report
├── 📄 README.md                            # This file
├── 📄 .gitignore                           # Git ignore rules
│
├── 📂 docs/                                # README assets (images for GitHub)
│   ├── MITLOGO.jpg
│   ├── Ok.jpeg
│   ├── Not_Ok.jpeg
│   └── Sample_output.png
│
├── 📂 Reduced_OK/                          # Dataset: OK components (200 images)
│   ├── best_001.jpeg
│   ├── best_002.jpeg
│   └── ... (best_001 – best_200)
│
├── 📂 Reduced_Not_OK/                      # Dataset: Defective components (200 images)
│   ├── worst_001.jpeg
│   ├── worst_002.jpeg
│   └── ... (worst_001 – worst_200)
│
└── 📂 GUI/                                 # Full-stack interactive GUI
    │
    ├── 📄 start-app.bat                    # Windows launcher script
    ├── 📄 start-app.sh                     # Linux/macOS launcher script
    ├── 📄 README.md                        # GUI-specific docs
    ├── 📄 INSTALLATION.md                  # Step-by-step setup guide
    ├── 📄 SUMMARY.md                       # GUI feature summary
    │
    ├── 📂 backend/                         # Flask REST API
    │   ├── app.py                          # Main Flask application & API routes
    │   ├── final.py                        # Core detection pipeline (Python/OpenCV)
    │   ├── requirements.txt                # Python dependencies
    │   ├── .env.example                    # Environment variable template
    │   └── uploads/                        # Temporary image upload directory
    │
    └── 📂 frontend/                        # React.js web application
        ├── package.json                    # Node dependencies
        ├── public/
        │   ├── index.html                  # HTML entry point
        │   ├── MITLOGO.jpg                 # Institute logo
        │   ├── Ok.jpeg                     # Sample OK image (displayed in About tab)
        │   └── Not Ok.jpeg                 # Sample NOT OK image (displayed in About tab)
        └── src/
            ├── App.js                      # Root component & tab routing
            ├── App.css                     # Global app styles
            ├── index.js                    # React entry point
            ├── index.css                   # Base CSS variables & reset
            └── components/
                ├── Header.js / Header.css          # Navigation header with logo
                ├── Footer.js / Footer.css          # Page footer
                ├── AboutTab.js / AboutTab.css      # About & system info page
                ├── TestTab.js / TestTab.css        # Image upload & inference page
                └── VisualizationModal.js / .css    # Step-by-step pipeline viewer
```

---

## 🚀 Installation & Setup

### Prerequisites

| Requirement | Version |
|-------------|---------|
| Python | 3.8 or higher |
| Node.js | 16 or higher |
| npm | 8 or higher |

### Quick Start (Windows)

```bash
# Clone the repository
git clone https://github.com/<your-username>/DSIP_Project_Defect_Detection.git
cd DSIP_Project_Defect_Detection

# Launch everything with one script
GUI\start-app.bat
```

### Manual Setup

#### Backend (Flask)
```bash
cd GUI/backend

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Linux/macOS

# Install dependencies
pip install -r requirements.txt

# Start the backend server
python app.py
# → Runs on http://localhost:5000
```

#### Frontend (React)
```bash
cd GUI/frontend

# Install Node dependencies
npm install

# Start the development server
npm start
# → Opens at http://localhost:3000
```

---

## 🖥️ GUI Usage

The interactive web GUI provides two main tabs:

### About Tab
- Overview of the defect detection system
- Sample OK vs NOT OK classification images
- Step-by-step explanation of the pipeline
- Technical specifications

### Test Tab
1. **Upload** — drag & drop or click to upload any component image (JPG, PNG, etc.)
2. **Classify** — the system runs the full 7-stage pipeline automatically
3. **Result** — displays **OK ✅** or **NOT OK ❌** with confidence metrics
4. **Visualise** — opens a modal showing every intermediate processing step
5. **Download** — save any visualization image for documentation

---

## 🛠️ Tech Stack

### Backend
| Component | Technology |
|-----------|------------|
| Web Framework | Flask (Python) |
| Image Processing | OpenCV (`cv2`) |
| Numerical Computing | NumPy |
| Image I/O | Pillow (PIL) |
| API | REST over HTTP |

### Frontend
| Component | Technology |
|-----------|------------|
| UI Framework | React 18 |
| Animations | Framer Motion |
| HTTP Client | Axios |
| Styling | Vanilla CSS |
| Build Tool | Create React App |

---

## 📜 License

This project is developed as part of a Digital Signal & Image Processing (DSIP) course project.

---

<div align="center">

Made with ❤️ · MIT Institute

</div>
