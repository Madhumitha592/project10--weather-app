import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
     const getWeather = async (e) => {
          e.preventDefault();
      if (!city.trim()) {
        setError("Enter a city name");
        setWeather(null);
        return;
    }
    setLoading(true);
    setError("");
    try {
      const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
      if (!apiKey) {
        throw new Error("API key not found.");
      }
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();
      console.log( data);
   if (!response.ok) {
        if (data.cod === 401) {
          throw new Error("Invalid API key.");
        }
          throw new Error(data.message || "Unable to get weather");
      }
     setWeather(data);
     } catch (err) {
      console.error("Weather error:", err);
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
 return (
    <div className="app">
      <div className="weather-container">
      <header>
          <h1>☁️ Weather App</h1>
          <p>Discover the weather around you</p>
        </header>
       <SearchBar
          city={city}
          setCity={setCity}
          getWeather={getWeather}
          loading={loading}
        />
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
     {!weather && !error && !loading && (
        <div className="welcome">
            <span>🌤️</span>
           <h2>Check Your City's Weather</h2>
            <p> Enter a city name to discover today's weather.</p>
          </div>
        )}

      

      </div>
    </div>
  );
}

export default App;



