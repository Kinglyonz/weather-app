import { useState } from 'react';
import { searchLocation, getWeatherData, getWeatherDescription, getWeatherIcon } from '../services/weatherService';
import './WeatherApp.css';

function WeatherApp() {
  const [searchQuery, setSearchQuery] = useState('');
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isCelsius, setIsCelsius] = useState(true);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setLocations([]);

    try {
      const results = await searchLocation(searchQuery);
      if (results.length === 0) {
        setError('No locations found. Please try a different search.');
      } else {
        setLocations(results);
      }
    } catch (err) {
      setError('Failed to search locations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = async (location) => {
    setSelectedLocation(location);
    setLocations([]);
    setLoading(true);
    setError(null);

    try {
      const weather = await getWeatherData(location.latitude, location.longitude);
      setWeatherData(weather);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const convertTemp = (celsius) => {
    if (isCelsius) return Math.round(celsius);
    return Math.round((celsius * 9/5) + 32);
  };

  const getTempUnit = () => isCelsius ? '°C' : '°F';

  const toggleTempUnit = () => {
    setIsCelsius(!isCelsius);
  };

  return (
    <div className="weather-app">
      <div className="container">
        <h1 className="title">Weather App</h1>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a city..."
            className="search-input"
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {locations.length > 0 && (
          <div className="locations-list">
            <h3>Select a location:</h3>
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => handleLocationSelect(location)}
                className="location-item"
              >
                <span className="location-name">{location.name}</span>
                {location.admin1 && <span className="location-region">, {location.admin1}</span>}
                <span className="location-country"> - {location.country}</span>
              </button>
            ))}
          </div>
        )}

        {weatherData && selectedLocation && (
          <div className="weather-display">
            <div className="location-header">
              <h2>{selectedLocation.name}</h2>
              <p className="location-details">
                {selectedLocation.admin1 && `${selectedLocation.admin1}, `}
                {selectedLocation.country}
              </p>
              <button onClick={toggleTempUnit} className="temp-toggle">
                Switch to {isCelsius ? 'Fahrenheit' : 'Celsius'}
              </button>
            </div>

            <div className="current-weather">
              <div className="weather-icon-large">
                {getWeatherIcon(weatherData.current.weather_code, weatherData.current.is_day)}
              </div>
              <div className="current-temp">
                {convertTemp(weatherData.current.temperature_2m)}{getTempUnit()}
              </div>
              <div className="weather-description">
                {getWeatherDescription(weatherData.current.weather_code)}
              </div>

              <div className="weather-details">
                <div className="detail-item">
                  <span className="detail-label">Feels like:</span>
                  <span className="detail-value">{convertTemp(weatherData.current.apparent_temperature)}{getTempUnit()}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Humidity:</span>
                  <span className="detail-value">{weatherData.current.relative_humidity_2m}%</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Wind Speed:</span>
                  <span className="detail-value">{Math.round(weatherData.current.wind_speed_10m)} km/h</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Precipitation:</span>
                  <span className="detail-value">{weatherData.current.precipitation} mm</span>
                </div>
              </div>
            </div>

            <div className="forecast">
              <h3>7-Day Forecast</h3>
              <div className="forecast-grid">
                {weatherData.daily.time.map((date, index) => (
                  <div key={date} className="forecast-day">
                    <div className="forecast-date">{formatDate(date)}</div>
                    <div className="forecast-icon">
                      {getWeatherIcon(weatherData.daily.weather_code[index], true)}
                    </div>
                    <div className="forecast-temps">
                      <span className="temp-max">{convertTemp(weatherData.daily.temperature_2m_max[index])}°</span>
                      <span className="temp-min">{convertTemp(weatherData.daily.temperature_2m_min[index])}°</span>
                    </div>
                    <div className="forecast-precipitation">
                      {weatherData.daily.precipitation_sum[index]} mm
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;
