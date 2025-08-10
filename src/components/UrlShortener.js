import React, { useState } from 'react';
import { motion } from 'framer-motion';

const UrlShortener = () => {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const shortenUrl = async () => {
    if (!url.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://url-shortener-service.p.rapidapi.com/shorten', {
        method: 'POST',
        headers: {
          'x-rapidapi-key': 'df8f585dedmsh427adba2f2a3a43p1d13a5jsne8af83e43355',
          'x-rapidapi-host': 'url-shortener-service.p.rapidapi.com',
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          url: url
        })
      });

      const result = await response.json();
      if (result.result_url) {
        setShortUrl(result.result_url);
      } else {
        setError('Failed to shorten URL. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    alert('Copied to clipboard!');
  };

  return (
    <section className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="section-title">URL Shortener</h1>
        <p className="section-subtitle">
          Transform your long URLs into clean, shareable links
        </p>

        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="input-group">
            <label htmlFor="url">Enter URL to shorten</label>
            <input
              type="url"
              id="url"
              className="input"
              placeholder="https://example.com/very-long-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={shortenUrl}
            disabled={loading}
            style={{ width: '100%', marginBottom: '1rem' }}
          >
            {loading ? <span className="loading"></span> : 'Shorten URL'}
          </button>

          {error && (
            <div style={{ color: '#ff6b6b', textAlign: 'center', marginBottom: '1rem' }}>
              {error}
            </div>
          )}

          {shortUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="result"
            >
              <h3 style={{ color: 'white', marginBottom: '1rem' }}>Shortened URL:</h3>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem',
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '1rem',
                borderRadius: '10px',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <input
                  type="text"
                  value={shortUrl}
                  readOnly
                  className="input"
                  style={{ flex: 1 }}
                />
                <button
                  className="btn btn-secondary"
                  onClick={copyToClipboard}
                >
                  Copy
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default UrlShortener;
