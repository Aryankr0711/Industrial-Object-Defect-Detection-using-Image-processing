import React from 'react';
import { motion } from 'framer-motion';
import './AboutTab.css';

function AboutTab({ sampleImages }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      className="about-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Why Defect Detection is Important */}
      <motion.section className="section importance" variants={itemVariants}>
        <div className="section-content">
          <h2>Why Defect Detection is Critical in Industries</h2>

          <div className="importance-grid">
            <motion.div className="importance-card" whileHover={{ scale: 1.05 }}>
              <div className="card-icon">💰</div>
              <h3>Financial Impact</h3>
              <p>
                Undetected defects lead to massive financial losses through product
                recalls, warranty claims, and potential lawsuits.
              </p>
            </motion.div>

            <motion.div className="importance-card" whileHover={{ scale: 1.05 }}>
              <div className="card-icon">⚠️</div>
              <h3>Safety Risk</h3>
              <p>
                Defective components can cause equipment failure, accidents, and
                jeopardize worker and consumer safety.
              </p>
            </motion.div>

            <motion.div className="importance-card" whileHover={{ scale: 1.05 }}>
              <div className="card-icon">📊</div>
              <h3>Reputation Loss</h3>
              <p>
                Quality issues damage brand reputation and customer trust, leading to
                lost market share and reduced competitiveness.
              </p>
            </motion.div>

            <motion.div className="importance-card" whileHover={{ scale: 1.05 }}>
              <div className="card-icon">🏭</div>
              <h3>Production Efficiency</h3>
              <p>
                Automated defect detection speeds up quality control and enables
                real-time feedback to production systems.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Sample Images */}
      <motion.section className="section samples" variants={itemVariants}>
        <h2>Sample Classification</h2>
        <div className="samples-grid">
          <div className="sample-card ok">
            <img src="/Ok.jpeg" alt="OK Component" />
            <div className="sample-label">
              <span className="badge-ok">✓ OK</span>
              <p>Good circular edge, smooth surface</p>
            </div>
          </div>

          <div className="sample-card not-ok">
            <img src="/Not Ok.jpeg" alt="NOT OK Component" />
            <div className="sample-label">
              <span className="badge-not-ok">✗ NOT OK</span>
              <p>Defects detected: edge irregularities</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section className="section method" variants={itemVariants}>
        <h2>How Our Detection System Works</h2>
        <div className="steps-container">
          <motion.div className="step" whileHover={{ scale: 1.02 }}>
            <div className="step-number">1</div>
            <h3>Image Loading & Preprocessing</h3>
            <p>Load image → Apply CLAHE for contrast enhancement</p>
          </motion.div>

          <div className="step-arrow">→</div>

          <motion.div className="step" whileHover={{ scale: 1.02 }}>
            <div className="step-number">2</div>
            <h3>Noise Reduction</h3>
            <p>Apply bilateral filter to remove noise while preserving edges</p>
          </motion.div>

          <div className="step-arrow">→</div>

          <motion.div className="step" whileHover={{ scale: 1.02 }}>
            <div className="step-number">3</div>
            <h3>Binary Segmentation</h3>
            <p>Apply Otsu thresholding to create clean binary mask</p>
          </motion.div>

          <div className="step-arrow">→</div>

          <motion.div className="step" whileHover={{ scale: 1.02 }}>
            <div className="step-number">4</div>
            <h3>Morphological Ops</h3>
            <p>Close small holes, open small blobs in binary image</p>
          </motion.div>

          <div className="step-arrow">→</div>

          <motion.div className="step" whileHover={{ scale: 1.02 }}>
            <div className="step-number">5</div>
            <h3>Contour Extraction</h3>
            <p>Find largest contour representing object boundary</p>
          </motion.div>

          <div className="step-arrow">→</div>

          <motion.div className="step" whileHover={{ scale: 1.02 }}>
            <div className="step-number">6</div>
            <h3>Feature Calculation</h3>
            <p>Calculate radial deviation, circularity, convexity metrics</p>
          </motion.div>

          <div className="step-arrow">→</div>

          <motion.div className="step" whileHover={{ scale: 1.02 }}>
            <div className="step-number">7</div>
            <h3>Classification</h3>
            <p>Compare metrics to thresholds → Output: OK or NOT OK</p>
          </motion.div>
        </div>
      </motion.section>

      {/* How to Use */}
      <motion.section className="section usage" variants={itemVariants}>
        <h2>How to Use This System</h2>
        <div className="usage-grid">
          <motion.div className="usage-card" whileHover={{ scale: 1.05 }}>
            <div className="usage-number">1</div>
            <h3>Go to Test Tab</h3>
            <p>Click on the "Test" tab in the navigation menu</p>
          </motion.div>

          <motion.div className="usage-card" whileHover={{ scale: 1.05 }}>
            <div className="usage-number">2</div>
            <h3>Upload Image</h3>
            <p>Upload an image file (JPG, PNG, etc.) or drag and drop</p>
          </motion.div>

          <motion.div className="usage-card" whileHover={{ scale: 1.05 }}>
            <div className="usage-number">3</div>
            <h3>Get Classification</h3>
            <p>System analyzes and displays "OK" or "NOT OK" result</p>
          </motion.div>

          <motion.div className="usage-card" whileHover={{ scale: 1.05 }}>
            <div className="usage-number">4</div>
            <h3>Visualize Steps</h3>
            <p>Click "Visualise" to see all processing steps</p>
          </motion.div>

          <motion.div className="usage-card" whileHover={{ scale: 1.05 }}>
            <div className="usage-number">5</div>
            <h3>Review Details</h3>
            <p>Review metrics: radial deviation, circularity, convexity</p>
          </motion.div>

          <motion.div className="usage-card" whileHover={{ scale: 1.05 }}>
            <div className="usage-number">6</div>
            <h3>Download Results</h3>
            <p>Download any visualization image for your records</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Technical Details */}
      <motion.section className="section technical" variants={itemVariants}>
        <h2>Technical Specifications</h2>
        <div className="tech-details">
          <div className="tech-row">
            <span className="tech-label">Algorithm:</span>
            <span className="tech-value">Edge Smoothness Analysis with Contour Detection</span>
          </div>
          <div className="tech-row">
            <span className="tech-label">Method:</span>
            <span className="tech-value">Otsu Thresholding + Morphological Operations</span>
          </div>
          <div className="tech-row">
            <span className="tech-label">Features:</span>
            <span className="tech-value">
              Radial Deviation, Std Dev, Circularity, Convexity, Hull Defects
            </span>
          </div>
          <div className="tech-row">
            <span className="tech-label">Classification:</span>
            <span className="tech-value">OK vs NOT OK (Binary)</span>
          </div>
          <div className="tech-row">
            <span className="tech-label">Accuracy:</span>
            <span className="tech-value">87% on test dataset</span>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}

export default AboutTab;
