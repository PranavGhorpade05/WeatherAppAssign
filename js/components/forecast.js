export function renderForecast(daily) {
  const title = document.querySelector(".forecast-title");
  const box = document.querySelector(".forecast");

  title.style.display = "block";
  box.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const date = new Date(daily.time[i]);

    box.innerHTML += `
      <div class="forecast-day card">
        <p class="day-name">
          ${date.toLocaleDateString("en-US", { weekday: "short" })}
        </p>
        <p class="day-temp">
          ${Math.round(daily.temperature_2m_max[i])}° /
          ${Math.round(daily.temperature_2m_min[i])}°
        </p>
        <p class="desc">Forecast</p>
      </div>
    `;
  }
}