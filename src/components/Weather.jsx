import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);
  const [hourlyData, setHourlyData] = useState([]);
  const [loading, setLoading] = useState(false);

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const search = async (city) => {
    if (city === "") {
      alert("都市の名前を入力してください");
      return;
    }
    try {
      setLoading(true);

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&lang=ja&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&lang=ja&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

      const forecastResponse = await fetch(forecastUrl);
      const forecastData = await forecastResponse.json();

      const currentHour = new Date().getHours();
      const hourlyForecast = forecastData.list.slice(0, 8).map((item) => {
        const hour = new Date(item.dt_txt).getHours();

        return {
          time: hour + "時",
          temp: Math.floor(item.main.temp),
          icon: allIcons[item.weather[0].icon] || clear_icon,
          active:Math.abs(hour - currentHour) <= 1
        };
      });

      setHourlyData(hourlyForecast);

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      const icon = allIcons[data.weather[0].icon] || clear_icon;
      const weatherMain = data.weather[0].main.toLowerCase();
      document.body.className = weatherMain;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        maxTemp: Math.floor(data.main.temp_max),
        minTemp: Math.floor(data.main.temp_min),
        location: data.name,
        icon: icon,
      });

      localStorage.setItem("city", city);

      setLoading(false);
    } catch (error) {
      setWeatherData(false);
      console.error("正しく入力されませんでした。");
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedCity = localStorage.getItem("city") || "tokyo";
    search(savedCity);
  }, []);

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          ref={inputRef}
          type="text"
          placeholder="検索"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              search(inputRef.current.value);
            }
          }}
        />
        <img
          src={search_icon}
          alt=""
          onClick={() => search(inputRef.current.value)}
        />
      </div>

      {loading && <p className="loading">Loading...</p>}
      {weatherData && (
        <>
          <img src={weatherData.icon} alt="" className="weather-icon" />
          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>
          <div className="temp-range">
            <p>最高 {weatherData.maxTemp}°C</p>
            <p>最低 {weatherData.minTemp}°C</p>
          </div>
        </>
      )}
      {weatherData && (
        <div className="weather-data">
          <div className="col">
            <img src={humidity_icon} alt="" />
            <div>
              <p>{weatherData.humidity}%</p>
              <span>湿度</span>
            </div>
          </div>

          <div className="col">
            <img src={wind_icon} alt="" />
            <div>
              <p>{weatherData.windSpeed}km/h</p>
              <span>風速</span>
            </div>
          </div>
        </div>
      )}
      <div className="hourly-forecast">
        {hourlyData.map((item, index) => (
          <div
            className={`hourly-item ${item.active ? "active" : ""}`}
            key={index}
          >
            <p>{item.time}</p>
            <img src={item.icon} alt="" />
            <p>{item.temp}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Weather;
