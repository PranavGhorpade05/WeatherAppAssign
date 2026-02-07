export function showEmptyState() {
  const box = document.querySelector(".empty");
  box.style.display = "block";

  box.innerHTML = `
    <div class="icon">
      <span class="material-symbols-outlined">star</span>
    </div>
    <h3 class="title">No favorite cities yet</h3>
    <p class="text">
      Search for a city and add it to your favorites.
    </p>
  `;
}

export function hideEmptyState() {
  document.querySelector(".empty").style.display = "none";
}