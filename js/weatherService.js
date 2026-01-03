import { mockWeatherData } from "./data.js";

/**
 * Simule un appel API asynchrone
 * @returns {Promise<Object>}
 */
export function fetchWeather() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockWeatherData);
    }, 800);
  });
}