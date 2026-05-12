import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './VisualizationModal.css';

function VisualizationModal({ visualizations, onClose }) {
  const steps = [
    { key: 'original', label: 'Original Image', icon: '📷' },
    { key: 'grayscale', label: 'Grayscale', icon: '⚫' },
    { key: 'blurred', label: 'Gaussian Blur', icon: '💨' },
    { key: 'binary', label: 'Binary (Otsu)', icon: '⚪' },
    { key: 'morphology', label: 'Morphological Ops', icon: '🔄' },
    { key: 'contour', label: 'Contour Detection', icon: '🔍' },
    { key: 'circle', label: 'Circle Fitting', icon: '⭕' },
  ];

  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleDownload = () => {
    const currentStepKey = steps[currentStep].key;
    const imageData = visualizations[currentStepKey];

    if (!imageData) return;

    const link = document.createElement('a');
    link.href = imageData;
    link.download = `${currentStepKey}_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentStepKey = steps[currentStep].key;
  const currentImage = visualizations[currentStepKey];

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-container"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <h2>Processing Pipeline Visualization</h2>
          <motion.button
            className="close-btn"
            onClick={onClose}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ✕
          </motion.button>
        </div>

        {/* Step Indicator */}
        <div className="step-info">
          <div className="step-header">
            <span className="step-icon">{steps[currentStep].icon}</span>
            <h3>{steps[currentStep].label}</h3>
          </div>
          <div className="step-counter">
            {currentStep + 1} / {steps.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar-container">
          <div
            className="progress-bar"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>

        {/* Image Display */}
        <motion.div
          className="image-container"
          key={currentStep}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          {currentImage ? (
            <img src={currentImage} alt={steps[currentStep].label} />
          ) : (
            <div className="image-error">Image not available</div>
          )}
        </motion.div>

        {/* Description */}
        <div className="step-description">
          <p>{getStepDescription(steps[currentStep].key)}</p>
        </div>

        {/* Controls */}
        <div className="modal-controls">
          <motion.button
            className="btn btn-nav"
            onClick={handlePrev}
            disabled={currentStep === 0}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ← Previous
          </motion.button>

          <motion.button
            className="btn btn-download"
            onClick={handleDownload}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ⬇️ Download
          </motion.button>

          <motion.button
            className="btn btn-nav"
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Next →
          </motion.button>
        </div>

        {/* Step Navigation */}
        <div className="step-navigation">
          <p className="nav-label">Jump to step:</p>
          <div className="step-buttons">
            {steps.map((step, idx) => (
              <motion.button
                key={idx}
                className={`step-btn ${idx === currentStep ? 'active' : ''}`}
                onClick={() => setCurrentStep(idx)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title={step.label}
              >
                {idx + 1}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function getStepDescription(stepKey) {
  const descriptions = {
    original: 'The original image uploaded for analysis. This is the input image containing the circular industrial component.',
    grayscale: 'Image converted to grayscale (single channel intensity). This simplifies the image for further processing.',
    blurred: 'Gaussian blur applied to smooth and reduce noise in the grayscale image. Kernel size: 9×9.',
    binary: 'Otsu thresholding applied to create a clean binary mask. Separates the object (white) from background (black).',
    morphology: 'Morphological operations (close and open) to fill small holes and remove noise while preserving the main object.',
    contour: 'Contour detection isolates the outer boundary of the component. The green line shows the detected contour.',
    circle: 'Minimum enclosing circle fitted to the contour. Red circle = perfect reference, green = actual contour.',
  };
  return descriptions[stepKey] || 'Processing step';
}

export default VisualizationModal;
