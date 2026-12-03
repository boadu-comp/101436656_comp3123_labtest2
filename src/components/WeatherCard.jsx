function WeatherCard({ weather }) {
  const condition = weather.weather[0];
  const main = weather.main;

  function formatTime(time) {
    return new Date(
      (time + weather.timezone) * 1000
    ).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC"
    });
  }

  function getTheme() {
    if (condition.icon.endsWith("n")) {
      return "night";
    }
    if (condition.icon === "02d") {
  return "partly-cloudy";
}

    switch (condition.main) {
      case "Clear":
        return "sunny";
      case "Clouds":
        return "cloudy";
      case "Rain":
      case "Drizzle":
      case "Thunderstorm":
        return "rainy";
      case "Snow":
        return "snowy";
      default:
        return "cloudy";
    }
  }

  return (
    <div className="weather-card">
      <div className={`current-weather ${getTheme()}`}>
        <p className="current-label">Current Weather</p>

        <h2>{weather.name}, {weather.sys.country}</h2>
        <p>Updated at {formatTime(weather.dt)} local time</p>

        <img
          src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
          alt={condition.description}
        />

        <h2 className="temperature">
          {Math.round(main.temp)}°C
        </h2>

        <p className="condition">{condition.description}</p>
        <p>Feels like {Math.round(main.feels_like)}°C</p>

        <div className="min-max">
          <span>Min: {Math.round(main.temp_min)}°C</span>
          <span>Max: {Math.round(main.temp_max)}°C</span>
        </div>
      </div>

      <div className="weather-details">
        <h2>Weather Details</h2>

        <div className="details-grid">
          <div className="detail">
            <span className="detail-icon">💧</span>
            <p>Humidity</p>
            <strong>{main.humidity}%</strong>
          </div>

          <div className="detail">
            <span className="detail-icon">💨</span>
            <p>Wind Speed</p>
            <strong>{(weather.wind.speed * 3.6).toFixed(1)} km/h</strong>
          </div>

         <div className="detail">
            <span className="detail-icon">⏱️</span>
            <p>Pressure</p>
            <strong>{main.pressure} hPa</strong>
        </div>

          <div className="detail">
            <span className="detail-icon">👁️</span>
            <p>Visibility</p>
            <strong>{weather.visibility / 1000} km</strong>
          </div>

          <div className="detail">
            <span className="detail-icon">☁️</span>
            <p>Cloud Coverage</p>
            <strong>{weather.clouds.all}%</strong>
          </div>

          <div className="detail">
            <span className="detail-icon">🧭</span>
            <p>Wind Direction</p>
            <strong>{weather.wind.deg}°</strong>
          </div>

          <div className="detail">
            <span className="detail-icon">🌅</span>
            <p>Sunrise</p>
            <strong>{formatTime(weather.sys.sunrise)}</strong>
          </div>

          <div className="detail">
            <span className="detail-icon">🌇</span>
            <p>Sunset</p>
            <strong>{formatTime(weather.sys.sunset)}</strong>
          </div>
        </div>

        <div className="coordinates">
          Latitude: {weather.coord.lat.toFixed(2)}° |
          Longitude: {weather.coord.lon.toFixed(2)}°
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
