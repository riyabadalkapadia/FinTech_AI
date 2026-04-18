import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const heroVideo = new URL('../vecteezy_technology-hud-background-4k-hd-resolution_22653070.mp4', import.meta.url).href;

const LandingPage: React.FC = () => {
  return (
    <div className="landing-page">
      <video
        className="hero-video-bg"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="hero-video-overlay"></div>
      <div className="animated-background">
        <div className="gradient-mesh"></div>
      </div>
      <div className="hero-wrapper">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.span
              className="hero-badge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Trending fintech market intelligence
            </motion.span>
            <motion.div
              className="hero-heading-wrapper"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <motion.div
                className="hero-glow"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
              <h1>AI Financial Intelligence Engine</h1>
            </motion.div>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Monitor behavior. Predict risk. Optimize capital automatically.
            </motion.p>
            <motion.div
              className="cta-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <Link to="/customer" className="cta-button primary">
                Enter Customer Simulator
              </Link>
              <Link to="/bank" className="cta-button secondary">
                View Bank Intelligence Dashboard
              </Link>
            </motion.div>
          </div>
          <div className="hero-visuals">
            <div className="floating-cards-row">
              <motion.div
                className="floating-card"
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="card-icon">🏦</div>
                <div className="card-value">$15,000</div>
                <div className="card-label">Bank Balance</div>
              </motion.div>
              <motion.div
                className="floating-card"
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              >
                <div className="card-icon">📈</div>
                <div className="card-value">$10,000</div>
                <div className="card-label">Investments</div>
              </motion.div>
              <motion.div
                className="floating-card"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              >
                <div className="card-icon">💰</div>
                <div className="card-value">$5,000</div>
                <div className="card-label">Savings</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;