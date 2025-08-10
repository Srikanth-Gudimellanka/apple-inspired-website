import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const fetchMovies = async (query = '', page = 1) => {
    setLoading(true);
    setError('');

    try {
      const url = `https://movie-database-api1.p.rapidapi.com/list_movies.json?limit=20&page=${page}&quality=all&genre=all&minimum_rating=0&query_term=${encodeURIComponent(query)}&sort_by=date_added&order_by=desc&with_rt_ratings=false`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'x-rapidapi-key': 'df8f585dedmsh427adba2f2a3a43p1d13a5jsne8af83e43355',
          'x-rapidapi-host': 'movie-database-api1.p.rapidapi.com'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();
      if (data.data && data.data.movies) {
        setMovies(data.data.movies);
      } else {
        setMovies([]);
        setError('No movies found');
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Failed to load movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchMovies(searchTerm, 1);
  };

  const loadNextPage = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchMovies(searchTerm, nextPage);
  };

  return (
    <section className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="section-title">Movies</h1>
        <p className="section-subtitle">
          Discover the latest movies with ratings and detailed information
        </p>

        <div className="card" style={{ maxWidth: '600px', margin: '0 auto 3rem' }}>
          <form onSubmit={handleSearch}>
            <div className="input-group">
              <label htmlFor="search">Search Movies</label>
              <input
                type="text"
                id="search"
                className="input"
                placeholder="Enter movie title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%' }}
            >
              {loading ? <span className="loading"></span> : 'Search Movies'}
            </button>
          </form>
        </div>

        {error && (
          <div style={{ color: '#ff6b6b', textAlign: 'center', marginBottom: '2rem' }}>
            {error}
          </div>
        )}

        {movies.length > 0 && (
          <div className="grid grid-3">
            {movies.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
                whileHover={{ scale: 1.05 }}
              >
                <div style={{ position: 'relative', marginBottom: '1rem' }}>
                  <img
                    src={movie.medium_cover_image || movie.large_cover_image}
                    alt={movie.title}
                    style={{
                      width: '100%',
                      height: '300px',
                      objectFit: 'cover',
                      borderRadius: '10px'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '5px',
                    fontSize: '0.8rem'
                  }}>
                    ⭐ {movie.rating}/10
                  </div>
                </div>
                
                <h3 style={{ 
                  color: 'white', 
                  marginBottom: '0.5rem', 
                  fontSize: '1.2rem',
                  fontWeight: '600'
                }}>
                  {movie.title}
                </h3>
                
                <p style={{ 
                  color: 'rgba(255, 255, 255, 0.7)', 
                  fontSize: '0.9rem',
                  marginBottom: '1rem'
                }}>
                  {movie.year} • {movie.runtime} min
                </p>

                <div style={{ marginBottom: '1rem' }}>
                  {movie.genres && movie.genres.map((genre, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '15px',
                        fontSize: '0.8rem',
                        marginRight: '0.5rem',
                        marginBottom: '0.5rem',
                        display: 'inline-block'
                      }}
                    >
                      {genre}
                    </span>
                  ))}
                </div>

                <p style={{ 
                  color: 'rgba(255, 255, 255, 0.8)', 
                  fontSize: '0.9rem',
                  lineHeight: '1.4',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {movie.summary || 'No description available.'}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {movies.length > 0 && !loading && (
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              className="btn btn-secondary"
              onClick={loadNextPage}
              disabled={loading}
            >
              Load More Movies
            </button>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default Movies;
