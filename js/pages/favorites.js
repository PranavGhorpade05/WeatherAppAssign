import { fetchCityCoords, fetchWeatherAndForecast } from "../api/weatherApi.js";
import { state } from "../state/appState.js";
import { initFavSearch } from "../components/favSearch.js";
import { showFavSearchResult } from "../components/favSearchResult.js";
import { renderFavorites } from "../components/favoritesList.js";
import { showEmptyState, hideEmptyState } from "../components/emptyState.js";
import { showLoading, hideLoading } from "../components/loadingBox.js";
import { addFavorite } from "../state/appState.js";

async function searchCity(city) {
  try {
    showLoading();

    const location = await fetchCityCoords(city);
    const weatherData = await fetchWeatherAndForecast(
      location.latitude,
      location.longitude
    );

    hideLoading();

    const cityObj = {
      name: `${location.name}, ${location.country}`,
      temp: weatherData.current_weather.temperature,
      wind: weatherData.current_weather.windspeed
    };

    showFavSearchResult(cityObj, (data) => {
      addFavorite(data);        
      refreshFavoritesUI();     
    });

  } catch (err) {
    hideLoading();
    alert("City not found.");
  }
}

function refreshFavoritesUI() {
  if (state.favorites.length === 0) {
    document.querySelector(".favorites-list").innerHTML = "";
    document.querySelector(".favorites-title").style.display = "none";
    showEmptyState();
  } else {
    hideEmptyState();
    renderFavorites(refreshFavoritesUI);
  }
}

initFavSearch(searchCity);
refreshFavoritesUI();