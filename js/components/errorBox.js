export function showError(city) {
  const errorBox = document.querySelector(".error");
  errorBox.style.display = "block";

  errorBox.innerHTML = `
    <div class="icon">
      <span class="material-symbols-outlined">location_off</span>
    </div>
    <h3 class="error-title">City Not Found</h3>
    <p class="msg">
      We couldn't find <span class="error-city">'${city}'</span>
    </p>
  `;
}

export function hideError() {
  document.querySelector(".error").style.display = "none";
}