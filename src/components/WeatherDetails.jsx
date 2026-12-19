import React from "react";
function WeatherDetails({ weather }) {
  return (
    <div className="weather-details">
     <div className="detail">
        <span>💧</span>
        <p>Humidity</p>
        <h3>{weather.main.humidity}%</h3>
      </div>
       <div className="detail">
        <span>🌬️</span>
        <p>Wind Speed</p>
        <h3>{(weather.wind.speed)} km/h
        </h3>
      </div>
       <div className="detail">
        <span>🌡️</span>
        <p>Temperature</p>
        <h3>{Math.round(weather.main.feels_like)}°C</h3>
      </div>
</div>
  );
}
export default WeatherDetails;
