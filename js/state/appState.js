export const state = {
  city: "Thane",
  weather: null,
  forecast: [],
  favorites: JSON.parse(localStorage.getItem("favorites")) || []
};

export function setWeather(data) {
  state.weather = data;
}

export function setForecast(data) {
  state.forecast = data;
}

export function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(state.favorites));
}

export function removeFavorite(cityName) {
  state.favorites = state.favorites.filter(c => c.name !== cityName);
  saveFavorites();
}

export function addFavorite(cityData) {
  const exists = state.favorites.some(c => c.name === cityData.name);
  if (exists) return;

  state.favorites.push(cityData);
  saveFavorites();
}