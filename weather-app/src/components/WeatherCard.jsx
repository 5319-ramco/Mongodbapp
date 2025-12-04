import React from "react";
import "../App.css";
function WeatherCard({ data }) {
  const icon = data.weather[0].icon;
  const temp = data.main.temp;
  const feels = data.main.feels_like;
  const condition = data.weather[0].description;

  return (
    <div className="weather-card">
      <h2>{data.name}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt="weather icon"
      />

      <h3>{temp}°C</h3>

      <p>{condition.toUpperCase()}</p>
      <p>Feels like: {feels}°C</p>
    </div>
  );
}

export default WeatherCard;
