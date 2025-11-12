
import '../index.css'
import React, { useEffect, useState } from "react";
// ✅ make sure you have this line

export default function WeatherDashboard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(false);
  const [input ,setinput]=useState();

  const API_KEY = "d865a1b2b8147a9400e5a6674c28621d"; // 🔑 Replace this
  const city = "Delhi";

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

      );
      if (!res.ok) throw new Error("Failed to fetch weather data");
      const data = await res.json();
      setWeather(data);
      document.title = `${data.main.temp}°C | ${data.name}`;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [refresh]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const timer = setInterval(() => {
      setRefresh((prev) => !prev);
    }, 5 * 60 * 1000);
    return () => clearInterval(timer); // ✅ cleanup timer
  }, []);
   
  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      setinput(input.trim());
      setinput("");
    }
};
  
  if (loading) return <p className="loading">Loading weather...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="weather-container">
         {/* 🔍 Search bar */}
      <form onSubmit={handleSearch} className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={input}
          onChange={(e) => setinput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <h2>🌦 Weather Dashboard</h2>
      <h3>{weather.name}</h3>
      <p className="desc">{weather.weather[0].description}</p>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p className='demo'>Wind: {weather.wind.speed} m/s</p>
      {/* <img
        alt="weather icon"
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
      /> */}
      <button onClick={() => setRefresh((prev) => !prev)}>🔄 Refresh</button>
    </div>
  );
}
