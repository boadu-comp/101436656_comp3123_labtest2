function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <h1>{Math.round(weather.main.temp)}°C</h1>
      <p>{weather.weather[0].description}</p>
      <p>Feels like {Math.round(weather.main.feels_like)}°C</p>

      <div className="weather-details">
        <p>Min Temperature: {weather.main.temp_min}°C</p>
        <p>Max Temperature: {weather.main.temp_max}°C</p>
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Pressure: {weather.main.pressure} hPa</p>
        <p>Wind Speed: {weather.wind.speed} m/s</p>
        <p>Visibility: {weather.visibility / 1000} km</p>
        <p>Cloud Coverage: {weather.clouds.all}%</p>
      </div>
    </div>
  );
}

export default WeatherCard;
