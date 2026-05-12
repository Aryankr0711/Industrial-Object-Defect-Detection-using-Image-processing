import React, { useState, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import VisualizationModal from './VisualizationModal';
import './TestTab.css';

function TestTab() {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showVisualization, setShowVisualization] = useState(false);
  const fileInputRef = useRef(null);
  const dragCounter = useRef(0);

  const handleImageSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
      setError(null);
      setResult(null);
    } else {
      setError('Please select a valid image file');
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImageSelect(file);
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      document.querySelector('.upload-zone').classList.add('drag-over');
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      document.querySelector('.upload-zone').classList.remove('drag-over');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current = 0;
    document.querySelector('.upload-zone').classList.remove('drag-over');

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleImageSelect(files[0]);
    }
  };

  const handleClassify = async () => {
    if (!image) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('image', image);

    try {
      const API_BASE = process.env.REACT_APP_API_URL || '';
      const response = await axios.post(
        `${API_BASE}/api/classify`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.data.status === 'success') {
        setResult(response.data);
      } else {
        setError(response.data.error || 'Classification failed');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error connecting to server');
      console.error('Classification error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setImagePreview(null);
    setResult(null);
    setError(null);
    setShowVisualization(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="test-container">
      <div className="test-grid">
        {/* Upload Section */}
        <motion.div
          className="section upload-section"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Upload Image</h2>

          <motion.div
            className="upload-zone"
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            whileHover={{ borderColor: 'var(--accent-color)' }}
          >
            <div className="upload-content">
              <div className="upload-icon">📁</div>
              <h3>Drag & Drop Image Here</h3>
              <p>or</p>
              <motion.button
                className="btn btn-primary"
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Browse Files
              </motion.button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInputChange}
              style={{ display: 'none' }}
            />
          </motion.div>

          {imagePreview && (
            <motion.div
              className="preview-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3>Selected Image</h3>
              <img src={imagePreview} alt="Preview" className="preview-image" />
              <p className="preview-filename">{image?.name}</p>

              <div className="button-group">
                <motion.button
                  className="btn btn-success"
                  onClick={handleClassify}
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {loading ? 'Analyzing...' : 'Classify Image'}
                </motion.button>
                <motion.button
                  className="btn btn-secondary"
                  onClick={handleReset}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Clear
                </motion.button>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              className="error-message"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span>⚠️ {error}</span>
            </motion.div>
          )}
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div
              className="section result-section"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h2>Classification Result</h2>

              {/* Classification Badge */}
              <motion.div
                className={`classification-badge ${
                  result.classification === 'OK' ? 'ok' : 'not-ok'
                }`}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="badge-circle">
                  <span className="badge-icon">
                    {result.classification === 'OK' ? '✓' : '✗'}
                  </span>
                </div>
                <div className="badge-text">
                  <h3>{result.classification}</h3>
                  <p>Component Status</p>
                </div>
              </motion.div>

              {/* Metrics */}
              <div className="metrics-section">
                <h3>Detection Metrics</h3>
                <div className="metrics-grid">
                  <motion.div
                    className="metric-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="metric-label">Relative Max Spike</div>
                    <div className="metric-value">{result.metrics?.rel_max?.toFixed(4)}</div>
                    <div className="metric-threshold">
                      Max: {result.thresholds?.rel_max?.toFixed(4)}
                    </div>
                    <div
                      className={`metric-status ${
                        result.metrics?.rel_max > result.thresholds?.rel_max
                          ? 'exceeded'
                          : 'ok'
                      }`}
                    >
                      {result.metrics?.rel_max > result.thresholds?.rel_max
                        ? '⚠️ Exceeded'
                        : '✓ Within'}
                    </div>
                  </motion.div>

                  <motion.div
                    className="metric-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="metric-label">Std Deviation (px)</div>
                    <div className="metric-value">{result.metrics?.std_dev?.toFixed(2)}</div>
                    <div className="metric-threshold">
                      Max: {result.thresholds?.std_dev?.toFixed(2)} px
                    </div>
                    <div
                      className={`metric-status ${
                        result.metrics?.std_dev > result.thresholds?.std_dev
                          ? 'exceeded'
                          : 'ok'
                      }`}
                    >
                      {result.metrics?.std_dev > result.thresholds?.std_dev
                        ? '⚠️ Exceeded'
                        : '✓ Within'}
                    </div>
                  </motion.div>

                  <motion.div
                    className="metric-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="metric-label">Convexity Ratio</div>
                    <div className="metric-value">
                      {result.metrics?.convexity_ratio?.toFixed(4)}
                    </div>
                    <div className="metric-threshold">
                      Max: {result.thresholds?.convexity_ratio?.toFixed(4)}
                    </div>
                    <div
                      className={`metric-status ${
                        result.metrics?.convexity_ratio > result.thresholds?.convexity_ratio
                          ? 'exceeded'
                          : 'ok'
                      }`}
                    >
                      {result.metrics?.convexity_ratio > result.thresholds?.convexity_ratio
                        ? '⚠️ Exceeded'
                        : '✓ Within'}
                    </div>
                  </motion.div>

                  <motion.div
                    className="metric-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="metric-label">Hull Defect Depth</div>
                    <div className="metric-value">
                      {result.metrics?.hull_defect?.toFixed(4)}
                    </div>
                    <div className="metric-threshold">
                      Max: {result.thresholds?.hull_defect?.toFixed(4)}
                    </div>
                    <div
                      className={`metric-status ${
                        result.metrics?.hull_defect > result.thresholds?.hull_defect
                          ? 'exceeded'
                          : 'ok'
                      }`}
                    >
                      {result.metrics?.hull_defect > result.thresholds?.hull_defect
                        ? '⚠️ Exceeded'
                        : '✓ Within'}
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Triggered Conditions */}
              {result.triggered_conditions && result.triggered_conditions.length > 0 && (
                <motion.div
                  className="conditions-section"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3>Triggered Conditions</h3>
                  <div className="conditions-list">
                    {result.triggered_conditions.map((condition, idx) => (
                      <motion.div
                        key={idx}
                        className="condition-item"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                      >
                        <span className="condition-icon">⚠️</span>
                        <span>{condition}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Visualization Button */}
              <motion.button
                className="btn btn-visualize"
                onClick={() => setShowVisualization(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🔍 Visualize Processing Steps
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Visualization Modal */}
      <AnimatePresence>
        {showVisualization && result && (
          <VisualizationModal
            visualizations={result.visualizations}
            onClose={() => setShowVisualization(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default TestTab;
