import { removeFavorite, state } from "../state/appState.js";

export function renderFavorites(onChange) {
    const list = document.querySelector(".favorites-list");
    const title = document.querySelector(".favorites-title");

    list.innerHTML = "";

    if (state.favorites.length === 0) {
        title.style.display = "none";
        return;
    }

    title.style.display = "block";

    state.favorites.forEach(city => {
        const card = document.createElement("div");
        card.className = "city";

        card.innerHTML = `
      <div class="icon">
        <span class="material-symbols-outlined">location_city</span>
      </div>

      <div class="info">
        <p class="name">${city.name}</p>
        <p class="weather-desc">
          ${city.temp}°C • Wind ${city.wind} km/h
        </p>
      </div>

      <button class="btn-remove">
        <span class="material-symbols-outlined">delete</span>
        Remove
      </button>
    `;

        card.querySelector(".btn-remove").onclick = () => {
            removeFavorite(city.name);
            onChange(); 
        };

        list.appendChild(card);
    });
}
