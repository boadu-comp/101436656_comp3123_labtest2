
import { useState, useEffect } from "react";
import axios from "axios";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        q: "Toronto",
        appid: apiKey,
        units: "metric"
      }
    })
      .then((response) => {
        setWeather(response.data);
      })
      .catch(() => {
        setError("Unable to retrieve weather information.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [apiKey]);

  return (
    <div className="app">
      <h1>Weather App</h1>

      {loading && <p>Loading weather...</p>}

      {error && <p>{error}</p>}

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
