// API service functions

export const shortenUrl = async (url) => {
  try {
    const response = await fetch('https://url-shortener-service.p.rapidapi.com/shorten', {
      method: 'POST',
      headers: {
        'x-rapidapi-key': 'df8f585dedmsh427adba2f2a3a43p1d13a5jsne8af83e43355',
        'x-rapidapi-host': 'url-shortener-service.p.rapidapi.com',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({ url })
    });

    const result = await response.json();
    return result;
  } catch (error) {
    throw new Error('Failed to shorten URL');
  }
};

export const getWeatherByCity = async (cityName) => {
  const API_KEY = '0d25bbe1c873fb05c9b5be2b26f92d04';
  
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('City not found');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch weather data');
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  const API_KEY = '0d25bbe1c873fb05c9b5be2b26f92d04';
  
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch weather data');
  }
};

export const getMovies = async (query = '', page = 1) => {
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
    return data;
  } catch (error) {
    throw new Error('Failed to fetch movies');
  }
};
