import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Industrial Defect Detection</h3>
            <p>Edge smoothness analysis for circular industrial components</p>
          </div>
          <div className="footer-section">
            <h4>Technology</h4>
            <ul>
              <li>Otsu Thresholding</li>
              <li>Contour Analysis</li>
              <li>Edge Detection</li>
              <li>Morphological Operations</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Method</h4>
            <ul>
              <li>Image Preprocessing</li>
              <li>Binary Segmentation</li>
              <li>Feature Extraction</li>
              <li>Classification</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <p>&copy; {currentYear} Industrial Defect Detection System. All rights reserved.</p>
        </div>
      </div>

      <div className="footer-bg"></div>
    </footer>
  );
}

export default Footer;
