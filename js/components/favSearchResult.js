export function showFavSearchResult(data, onAdd) {
  const box = document.querySelector(".fav-result");

  box.style.display = "block";
  box.innerHTML = `
    <div class="city">
      <div class="icon">
        <span class="material-symbols-outlined">location_city</span>
      </div>

      <div class="info">
        <p class="name">${data.name}</p>
        <p class="weather-desc">
          ${data.temp}°C • Wind ${data.wind} km/h
        </p>
      </div>

      <button class="btn btn-add">
        Add to Favorites
      </button>
    </div>
  `;

  const addBtn = box.querySelector(".btn-add");

  addBtn.onclick = () => {
    onAdd(data);
    box.style.display = "none";
  };
}

export function hideFavSearchResult() {
  document.querySelector(".fav-result").style.display = "none";
}