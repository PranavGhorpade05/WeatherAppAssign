export function renderCurrentWeather(data) {
  const box = document.querySelector(".weather");
  box.style.display = "flex";

  box.innerHTML = `
    <div class="weather-left">
      <p class="name">${data.name}</p>
      <p class="temp">${Math.round(data.temp)}°C</p>
      <p class="description">Current Weather</p>
    </div>

    <div class="weather-right">
      <div class="extra-info">
        <span>Wind: ${data.wind} km/h</span>
      </div>
    </div>
  `;
}