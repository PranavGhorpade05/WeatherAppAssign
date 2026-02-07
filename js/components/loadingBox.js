export function showLoading() {
  const box = document.querySelector(".loading");
  box.style.display = "block";

  box.innerHTML = `
    <div class="spinner"></div>
    <p class="loading-text">Loading weather data...</p>
  `;
}

export function hideLoading() {
  const box = document.querySelector(".loading");
  box.style.display = "none";
  box.innerHTML = "";
}