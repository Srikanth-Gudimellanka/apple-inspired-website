import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = '0d25bbe1c873fb05c9b5be2b26f92d04';

  const getWeather = async (cityName) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.error('Error:', error);
      setError('City not found. Please check the spelling and try again.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentLocationWeather = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
            );
            const data = await response.json();
            setWeather(data);
            setCity(data.name);
          } catch (error) {
            setError('Failed to get weather for your location');
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          setError('Location access denied');
          setLoading(false);
        }
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      getWeather(city);
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <section className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="section-title">Weather</h1>
        <p className="section-subtitle">
          Get real-time weather information for any location
        </p>

        <div className="grid grid-2">
          <div className="card">
            <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>Search Weather</h3>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="city">City Name</label>
                <input
                  type="text"
                  id="city"
                  className="input"
                  placeholder="Enter city name"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ width: '100%', marginBottom: '1rem' }}
              >
                {loading ? <span className="loading"></span> : 'Get Weather'}
              </button>
            </form>
            
            <button
              className="btn btn-secondary"
              onClick={getCurrentLocationWeather}
              disabled={loading}
              style={{ width: '100%' }}
            >
              Use My Location
            </button>

            {error && (
              <div style={{ color: '#ff6b6b', textAlign: 'center', marginTop: '1rem' }}>
                {error}
              </div>
            )}
          </div>

          {weather && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="card"
            >
              <div style={{ textAlign: 'center' }}>
                <h2 style={{ color: 'white', marginBottom: '1rem' }}>
                  {weather.name}, {weather.sys.country}
                </h2>
                <img
                  src={getWeatherIcon(weather.weather[0].icon)}
                  alt={weather.weather[0].description}
                  style={{ width: '80px', height: '80px' }}
                />
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', margin: '1rem 0' }}>
                  {Math.round(weather.main.temp)}°C
                </div>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.2rem', marginBottom: '2rem' }}>
                  {weather.weather[0].description}
                </p>
                
                <div className="grid grid-2" style={{ gap: '1rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>Feels like</p>
                    <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>
                      {Math.round(weather.main.feels_like)}°C
                    </p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>Humidity</p>
                    <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>
                      {weather.main.humidity}%
                    </p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>Wind Speed</p>
                    <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>
                      {weather.wind.speed} m/s
                    </p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>Pressure</p>
                    <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>
                      {weather.main.pressure} hPa
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Weather;
