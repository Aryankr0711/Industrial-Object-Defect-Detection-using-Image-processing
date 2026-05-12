import React from 'react';
import { motion } from 'framer-motion';
import './Header.css';

function Header({ activeTab, setActiveTab }) {
  return (
    <header className="header">
      <div className="header-container">
        <motion.div
          className="logo-section"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="logo-icon">
            <img src="/MITLOGO.jpg" alt="MIT Logo" className="mit-logo" />
          </div>
          <div className="logo-text">
            <h1>Industrial Defect Detection</h1>
            <p className="subtitle">Edge Smoothness Analysis System</p>
          </div>
        </motion.div>

        <nav className="nav-tabs">
          <motion.button
            className={`nav-tab ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            About
          </motion.button>
          <motion.button
            className={`nav-tab ${activeTab === 'test' ? 'active' : ''}`}
            onClick={() => setActiveTab('test')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Test
          </motion.button>
        </nav>
      </div>

      <div className="header-bg-animation">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
      </div>
    </header>
  );
}

export default Header;
