import { fetchWeather } from "./weatherService.js";

const weatherContainer = document.getElementById("weather");

function renderWeather(weather) {
  weatherContainer.innerHTML = `
    <div class="weather-city">${weather.city}</div>
    <div class="weather-temp">${weather.temperature}°C</div>
    <div class="weather-desc">${weather.description}</div>
    <p>💧 Humidité : ${weather.humidity}%</p>
    <p>🌬 Vent : ${weather.wind} km/h</p>
  `;
}

async function initApp() {
  weatherContainer.innerHTML = "<p>Chargement des données météo...</p>";
  const weather = await fetchWeather();
  renderWeather(weather);
}

initApp();