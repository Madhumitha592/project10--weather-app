import React from "react";
import WeatherDetails from "./WeatherDetails";

function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
     <h2>{weather.name}, {weather.sys.country} </h2>

      <p className="date"> {new Date(weather.dt * 1000).toLocaleString()} </p>
     <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description}/>
    <h1 className="temperature">{Math.round(weather.main.temp)}°C</h1>
      <h3>{weather.weather[0].description}
      </h3><WeatherDetails weather={weather} />
</div>
  );
}
export default WeatherCard;
