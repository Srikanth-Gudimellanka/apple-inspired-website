import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ setActiveSection }) => {
  return (
    <section className="section gradient-bg">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        <h1 className="section-title">
          Think Different.
          <br />
          Build Amazing.
        </h1>
        <p className="section-subtitle">
          Experience the perfect blend of beautiful design and powerful functionality.
          Our Apple-inspired platform brings together essential tools in one elegant interface.
        </p>
        <div className="hero-features grid grid-3">
          <motion.div
            className="card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={() => setActiveSection('urlshortener')}
            style={{ cursor: 'pointer' }}
          >
            <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>
              🔗 URL Shortener
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              Transform long URLs into clean, shareable links with our elegant shortening service.
            </p>
          </motion.div>
          <motion.div
            className="card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={() => setActiveSection('weather')}
            style={{ cursor: 'pointer' }}
          >
            <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>
              ⛅ Weather
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              Stay informed with beautiful, location-based weather updates and forecasts.
            </p>
          </motion.div>
          <motion.div
            className="card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={() => setActiveSection('movies')}
            style={{ cursor: 'pointer' }}
          >
            <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>
              🎬 Movies
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              Discover the latest movies with ratings, reviews, and detailed information.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
