import { fetchCityCoords, fetchWeatherAndForecast } from "../api/weatherApi.js";
import { setWeather, setForecast, state } from "../state/appState.js";
import { renderCurrentWeather } from "../components/currentWeather.js";
import { renderForecast } from "../components/forecast.js";
import { showError, hideError } from "../components/errorBox.js";
import { initSearch } from "../components/search.js";
import { showLoading, hideLoading } from "../components/loadingBox.js";

async function loadCity(city) {
  try {
    hideError();
    showLoading();

    document.querySelector(".weather").style.display = "none";
    document.querySelector(".forecast-title").style.display = "none";
    document.querySelector(".forecast").innerHTML = "";

    const location = await fetchCityCoords(city);

    const weatherData = await fetchWeatherAndForecast(
      location.latitude,
      location.longitude
    );

    setWeather({
      name: `${location.name}, ${location.country}`,
      temp: weatherData.current_weather.temperature,
      wind: weatherData.current_weather.windspeed
    });

    setForecast(weatherData.daily);

    hideLoading();
    renderCurrentWeather(state.weather);
    renderForecast(state.forecast);

  } catch (err) {
    hideLoading();
    showError(city);
  }
}

loadCity(state.city);
initSearch(loadCity);