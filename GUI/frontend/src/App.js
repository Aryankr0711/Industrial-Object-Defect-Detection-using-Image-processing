import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import AboutTab from './components/AboutTab';
import TestTab from './components/TestTab';

function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [sampleImages, setSampleImages] = useState(null);

  useEffect(() => {
    // Fetch sample images on mount
    fetchSampleImages();
  }, []);

  const fetchSampleImages = async () => {
    try {
      const API_BASE = process.env.REACT_APP_API_URL || '';
      const response = await axios.get(`${API_BASE}/api/sample-images`);
      setSampleImages(response.data);
    } catch (error) {
      console.error('Error fetching sample images:', error);
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'about' && <AboutTab sampleImages={sampleImages} />}
          {activeTab === 'test' && <TestTab />}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
