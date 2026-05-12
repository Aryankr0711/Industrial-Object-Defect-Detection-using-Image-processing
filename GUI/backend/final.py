"""
Industrial Defect Detection - Core Classification Module
This module extracts and runs the defect detection logic from the notebook
"""

import cv2
import numpy as np
import io
import base64
from PIL import Image
from typing import Tuple, Dict, List, Optional

# ═══════════════════════════════════════════════════════════════════════════════
# CLASSIFICATION THRESHOLDS (from notebook)
# ═══════════════════════════════════════════════════════════════════════════════

REL_MAX_THRESH = 0.0515  # relative max spike (scale-invariant)
STD_DEV_THRESH = 1.65  # px — std of radial deviations
CONVEX_THRESH = 1.0724  # convexity ratio
HULL_DEF_THRESH = 0.0332  # normalised max convex-hull defect depth


class DefectDetector:
    """Industrial defect detection classifier."""

    def __init__(self):
        """Initialize the detector with classification thresholds."""
        self.rel_max_thresh = REL_MAX_THRESH
        self.std_dev_thresh = STD_DEV_THRESH
        self.convex_thresh = CONVEX_THRESH
        self.hull_def_thresh = HULL_DEF_THRESH

    def classify(self, image_input) -> Dict:
        """
        Classify an image as 'OK' or 'NOT OK'.
        
        Args:
            image_input: Either a file path (str), numpy array, or PIL Image
            
        Returns:
            Dictionary with classification result and metrics
        """
        try:
            # Load image
            if isinstance(image_input, str):
                img_bgr = cv2.imread(image_input)
                if img_bgr is None:
                    return {"error": f"Cannot load image: {image_input}"}
            elif isinstance(image_input, np.ndarray):
                img_bgr = image_input
            elif isinstance(image_input, Image.Image):
                img_bgr = cv2.cvtColor(np.array(image_input), cv2.COLOR_RGB2BGR)
            else:
                return {"error": "Invalid image input type"}

            if img_bgr is None or img_bgr.size == 0:
                return {"error": "Invalid image"}

            # Run preprocessing and classification
            result = self._process_image(img_bgr)
            return result

        except Exception as e:
            return {"error": str(e)}

    def _process_image(self, img_bgr: np.ndarray) -> Dict:
        """
        Process image through the full pipeline and return classification.
        
        Args:
            img_bgr: OpenCV image (BGR format)
            
        Returns:
            Dictionary with results and intermediate steps
        """
        try:
            # Store original for reference
            original = img_bgr.copy()
            gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)

            # Step 1: CLAHE (Contrast Limited Adaptive Histogram Equalization)
            clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
            equalized = clahe.apply(gray)

            # Step 2: Bilateral filter (edge-preserving noise removal)
            filtered = cv2.bilateralFilter(equalized, d=9, sigmaColor=75, sigmaSpace=75)

            # Step 3: Gaussian blur
            blurred = cv2.GaussianBlur(filtered, (9, 9), 0)

            # Step 4: Otsu threshold
            _, binary = cv2.threshold(
                blurred, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU
            )

            # Step 5: Morphological close (fill holes)
            k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
            cleaned = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, k, iterations=2)
            cleaned = cv2.morphologyEx(cleaned, cv2.MORPH_OPEN, k, iterations=1)

            # Step 6: Find largest contour
            contours, _ = cv2.findContours(
                cleaned, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE
            )
            if not contours or len(contours) == 0:
                return {"error": "No contours found", "status": "error"}

            main_contour = max(contours, key=cv2.contourArea)
            if len(main_contour) < 5:
                return {"error": "Contour too small", "status": "error"}

            # Step 7: Fit minimum enclosing circle
            (cx, cy), radius = cv2.minEnclosingCircle(main_contour)
            if radius == 0:
                return {"error": "Invalid circle fit", "status": "error"}

            # Step 8: Calculate metrics
            pts = main_contour[:, 0, :]
            dists = np.sqrt((pts[:, 0] - cx) ** 2 + (pts[:, 1] - cy) ** 2)
            devs = np.abs(dists - radius)
            max_dev = float(np.max(devs))
            std_dev = float(np.std(devs))
            rel_max = max_dev / radius

            # Convexity ratio
            hull_pts = cv2.convexHull(main_contour)
            perimeter = cv2.arcLength(main_contour, True)
            hull_perimeter = cv2.arcLength(hull_pts, True)
            convexity_ratio = (
                perimeter / hull_perimeter if hull_perimeter > 0 else 1.0
            )

            # Convex hull defect
            hull_idx = cv2.convexHull(main_contour, returnPoints=False)
            norm_hull_defect = 0.0
            if hull_idx is not None and len(hull_idx) > 3:
                try:
                    defects = cv2.convexityDefects(main_contour, hull_idx)
                    if defects is not None and len(defects) > 0:
                        depths = defects[:, 0, 3] / 256.0
                        norm_hull_defect = float(np.max(depths)) / radius
                except Exception:
                    pass

            # Step 9: Classification (OR logic)
            is_defect = (
                rel_max > self.rel_max_thresh
                or std_dev > self.std_dev_thresh
                or convexity_ratio > self.convex_thresh
                or norm_hull_defect > self.hull_def_thresh
            )

            label = "NOT OK" if is_defect else "OK"

            # Prepare visualization images for frontend
            visualizations = self._create_visualizations(
                original, gray, blurred, binary, cleaned, main_contour, cx, cy, radius, devs
            )

            return {
                "status": "success",
                "classification": label,
                "confidence": 0.95,
                "metrics": {
                    "rel_max": round(rel_max, 4),
                    "std_dev": round(std_dev, 2),
                    "convexity_ratio": round(convexity_ratio, 4),
                    "hull_defect": round(norm_hull_defect, 4),
                },
                "thresholds": {
                    "rel_max": self.rel_max_thresh,
                    "std_dev": self.std_dev_thresh,
                    "convexity_ratio": self.convex_thresh,
                    "hull_defect": self.hull_def_thresh,
                },
                "triggered_conditions": self._get_triggered_conditions(
                    rel_max, std_dev, convexity_ratio, norm_hull_defect
                ),
                "visualizations": visualizations,
            }

        except Exception as e:
            return {"error": str(e), "status": "error"}

    def _get_triggered_conditions(
        self, rel_max, std_dev, convexity_ratio, hull_defect
    ) -> List[str]:
        """Determine which conditions triggered the defect flag."""
        conditions = []
        if rel_max > self.rel_max_thresh:
            conditions.append(
                f"Relative max spike {rel_max:.4f} > {self.rel_max_thresh}"
            )
        if std_dev > self.std_dev_thresh:
            conditions.append(f"Std deviation {std_dev:.2f}px > {self.std_dev_thresh}px")
        if convexity_ratio > self.convex_thresh:
            conditions.append(
                f"Convexity ratio {convexity_ratio:.4f} > {self.convex_thresh}"
            )
        if hull_defect > self.hull_def_thresh:
            conditions.append(
                f"Hull defect {hull_defect:.4f} > {self.hull_def_thresh}"
            )
        return conditions

    def _create_visualizations(
        self, original, gray, blurred, binary, cleaned, contour, cx, cy, radius, devs
    ) -> Dict[str, str]:
        """
        Create visualization images for the processing pipeline.
        
        Returns dictionary with base64 encoded images
        """
        visualizations = {}

        # 1. Original image
        visualizations["original"] = self._image_to_base64(original, is_bgr=True)

        # 2. Grayscale
        visualizations["grayscale"] = self._image_to_base64(gray)

        # 3. Blurred
        visualizations["blurred"] = self._image_to_base64(blurred)

        # 4. Binary
        visualizations["binary"] = self._image_to_base64(binary)

        # 5. Morphological
        visualizations["morphology"] = self._image_to_base64(cleaned)

        # 6. Contour on grayscale
        contour_img = cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)
        cv2.drawContours(contour_img, [contour], -1, (0, 255, 0), 2)
        visualizations["contour"] = self._image_to_base64(contour_img, is_bgr=True)

        # 7. Contour + fitted circle
        circle_img = cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)
        cv2.drawContours(circle_img, [contour], -1, (0, 255, 0), 2)
        cv2.circle(circle_img, (int(cx), int(cy)), int(radius), (0, 0, 255), 2)
        cv2.circle(circle_img, (int(cx), int(cy)), 5, (255, 255, 0), -1)
        visualizations["circle"] = self._image_to_base64(circle_img, is_bgr=True)

        # 8. Subcontour visualization
        subcontour_img = cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)
        # Draw radial lines from center for each contour point
        for i, (x, y) in enumerate(contour[:, 0, :]):
            if i % 10 == 0:  # Draw every 10th point to avoid clutter
                cv2.line(subcontour_img, (int(cx), int(cy)), (int(x), int(y)), (255, 0, 0), 1)
        cv2.drawContours(subcontour_img, [contour], -1, (0, 255, 0), 2)
        visualizations["subcontour"] = self._image_to_base64(subcontour_img, is_bgr=True)

        return visualizations

    def _image_to_base64(self, img: np.ndarray, is_bgr: bool = False) -> str:
        """Convert image to base64 string."""
        if is_bgr:
            img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
            pil_img = Image.fromarray(img)
        else:
            pil_img = Image.fromarray(img, mode="L")

        with io.BytesIO() as buffer:
            pil_img.save(buffer, format="PNG")
            img_base64 = base64.b64encode(buffer.getvalue()).decode()
        return f"data:image/png;base64,{img_base64}"


# Singleton instance
detector = DefectDetector()
