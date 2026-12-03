import { useState, useEffect } from "react";
import axios from "axios";
import { from } from "rxjs";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [search, setSearch] = useState({ city: "Toronto" });
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    const controller = new AbortController();

    const weather$ = from(
      axios.get("https://api.openweathermap.org/data/2.5/weather", {
        params: {
          q: search.city,
          appid: apiKey,
          units: "metric"
        },
        signal: controller.signal
      })
    );

    const subscription = weather$.subscribe({
      next: (response) => {
        setWeather(response.data);
        setLoading(false);
      },
      error: (err) => {
        if (err.response?.status === 404) {
          setError("City not found. Please try again.");
        } else {
          setError("Unable to retrieve weather information.");
        }

        setLoading(false);
      }
    });

    return () => {
      subscription.unsubscribe();
      controller.abort();
    };
  }, [search, apiKey]);

  function handleSearch(city) {
    setLoading(true);
    setError("");
    setWeather(null);
    setSearch({ city });
  }

  return (
    <div className="app">
      <h1>🌤️ Weather App</h1>

      <p className="subtitle">
        Check current weather conditions around the world.
      </p>

      <SearchBar onSearch={handleSearch} />

      {loading && (
        <p className="loading">Loading weather...</p>
      )}

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard weather={weather} />}

      <footer>
        Weather data provided by{" "}
        <a
          href="https://openweathermap.org/"
          target="_blank"
          rel="noreferrer"
        >
          OpenWeatherMap
        </a>
      </footer>
    </div>
  );
}

export default App;
