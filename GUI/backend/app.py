"""
Flask Backend for Industrial Defect Detection System
Handles image upload, processing, and classification
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import cv2
import numpy as np
from PIL import Image
import io
from final import detector

# ═══════════════════════════════════════════════════════════════════════════════
# CONFIGURATION
# ═══════════════════════════════════════════════════════════════════════════════

app = Flask(__name__, static_folder='../frontend/build', static_url_path='/')
CORS(app)

UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "bmp", "tiff"}
MAX_CONTENT_LENGTH = 50 * 1024 * 1024  # 50MB max file size

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_CONTENT_LENGTH


# ═══════════════════════════════════════════════════════════════════════════════
# UTILITY FUNCTIONS
# ═══════════════════════════════════════════════════════════════════════════════


def allowed_file(filename):
    """Check if file has allowed extension."""
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def load_image_from_request(request_file):
    """
    Load image from Flask request file object.
    
    Returns:
        Tuple of (image_array, error_message)
    """
    try:
        if not request_file or request_file.filename == "":
            return None, "No file provided"

        if not allowed_file(request_file.filename):
            return None, f"File type not allowed. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"

        # Read image
        image_data = request_file.read()
        image_array = np.frombuffer(image_data, np.uint8)
        img = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

        if img is None:
            return None, "Invalid image file"

        return img, None
    except Exception as e:
        return None, str(e)


# ═══════════════════════════════════════════════════════════════════════════════
# API ROUTES
# ═══════════════════════════════════════════════════════════════════════════════


@app.route("/api/health", methods=["GET"])
def health_check():
    """Health check endpoint."""
    return jsonify({"status": "healthy", "service": "defect_detection_backend"})


@app.route("/api/classify", methods=["POST"])
def classify_image():
    """
    Classify uploaded image as OK or NOT OK.
    
    Expected: multipart/form-data with 'image' field containing image file
    Returns: JSON with classification result and visualizations
    """
    try:
        # Validate request
        if "image" not in request.files:
            return jsonify({"error": "No image provided"}), 400

        image_file = request.files["image"]

        # Load and validate image
        img, error = load_image_from_request(image_file)
        if error:
            return jsonify({"error": error}), 400

        # Classify
        result = detector.classify(img)

        # Add metadata
        result["filename"] = secure_filename(image_file.filename)

        return jsonify(result), 200

    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500


@app.route("/api/sample-images", methods=["GET"])
def get_sample_images():
    """Return the sample OK and NOT OK images from Public folder."""
    try:
        public_folder = os.path.join(os.path.dirname(__file__), "..", "Public")
        
        result = {}
        
        # Try to load OK image
        ok_path = os.path.join(public_folder, "Ok.jpeg")
        if os.path.exists(ok_path):
            try:
                img = cv2.imread(ok_path)
                if img is not None:
                    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
                    result["ok_image"] = detector._image_to_base64(img_rgb)
            except:
                pass
        
        # Try to load NOT OK image
        notok_path = os.path.join(public_folder, "Not Ok.jpeg")
        if os.path.exists(notok_path):
            try:
                img = cv2.imread(notok_path)
                if img is not None:
                    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
                    result["not_ok_image"] = detector._image_to_base64(img_rgb)
            except:
                pass
        
        return jsonify(result), 200
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/thresholds", methods=["GET"])
def get_thresholds():
    """Return classification thresholds."""
    return jsonify(
        {
            "rel_max_thresh": detector.rel_max_thresh,
            "std_dev_thresh": detector.std_dev_thresh,
            "convex_thresh": detector.convex_thresh,
            "hull_def_thresh": detector.hull_def_thresh,
        }
    )


@app.route("/api/info", methods=["GET"])
def get_info():
    """Return project information."""
    return jsonify(
        {
            "title": "Industrial Defect Detection - Edge Smoothness Analysis",
            "description": "Automated quality control system for circular industrial components",
            "method": "Edge Smoothness Detection using Otsu Thresholding and Contour Analysis",
            "version": "1.0.0",
        }
    )


# ═══════════════════════════════════════════════════════════════════════════════
# REACT FRONTEND SERVING
# ═══════════════════════════════════════════════════════════════════════════════

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    """Serve React frontend static files."""
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')


# ═══════════════════════════════════════════════════════════════════════════════
# ERROR HANDLERS
# ═══════════════════════════════════════════════════════════════════════════════


@app.errorhandler(413)
def request_entity_too_large(error):
    """Handle file too large error."""
    return jsonify({"error": "File too large. Maximum size: 50MB"}), 413


@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors."""
    return jsonify({"error": "Endpoint not found"}), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors."""
    return jsonify({"error": "Internal server error"}), 500


# ═══════════════════════════════════════════════════════════════════════════════
# MAIN
# ═══════════════════════════════════════════════════════════════════════════════


if __name__ == "__main__":
    print("=" * 62)
    print("  Industrial Defect Detection Backend - Flask Server")
    print("=" * 62)
    print("\nStarting server on http://localhost:5000")
    print("CORS enabled for frontend communication")
    print("\nAvailable endpoints:")
    print("  GET  /api/health           - Health check")
    print("  GET  /api/info             - Project information")
    print("  GET  /api/thresholds       - Classification thresholds")
    print("  GET  /api/sample-images    - Sample OK and NOT OK images")
    print("  POST /api/classify         - Classify uploaded image")
    print("\n")

    app.run(debug=True, host="0.0.0.0", port=5000)
