import { fetchWeather, fetchForecast } from "./api.js";
import { saveCity, getCity } from "./storage.js";

const form = document.querySelector(".search-form");
const input = document.getElementById("cityInput");
const currentWeatherEl = document.querySelector(".current-weather");
const forecastGrid = document.querySelector(".forecast-grid");
const loading = document.getElementById("loading");
const error = document.getElementById("error");


async function loadWeather(city) {
  try {
    loading.classList.remove("hidden");
    error.classList.add("hidden");

    const weather = await fetchWeather(city);
    const forecast = await fetchForecast(city);

    displayCurrent(weather);
    displayForecast(forecast);

    saveCity(city);
  } catch (err) {
    error.textContent = err.message;
    error.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}

function displayCurrent(data) {
  const iconCode = data.weather[0].icon;
  const condition = data.weather[0].main.toLowerCase();

  currentWeatherEl.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>

    <img 
      src="https://openweathermap.org/img/wn/${iconCode}@2x.png"
      alt="Weather Icon"
      class="weather-icon ${condition}"
    />

    <p>🌡️ Temperature: ${data.main.temp} °C</p>
    <p>☁️ Weather: ${data.weather[0].description}</p>
    <p>💨 Wind: ${data.wind.speed} m/s</p>
  `;
}


function displayForecast(data) {
  forecastGrid.innerHTML = "";

  const days = data.list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  days.forEach(day => {
    const icon = day.weather[0].icon;
    const condition = day.weather[0].main.toLowerCase();

    const card = document.createElement("div");
    card.className = "forecast-card";

    card.innerHTML = `
      <h4>${new Date(day.dt_txt).toDateString()}</h4>

      <img 
        src="https://openweathermap.org/img/wn/${icon}@2x.png"
        alt="Forecast Icon"
        class="forecast-icon ${condition}"
      />

      <p>🌡️ ${day.main.temp} °C</p>
      <p>${day.weather[0].main}</p>
    `;

    forecastGrid.appendChild(card);
  });
}


form.addEventListener("submit", e => {
  e.preventDefault();
  loadWeather(input.value.trim());
});

const savedCity = getCity();
if (savedCity) loadWeather(savedCity);


