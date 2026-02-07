export function initFavSearch(onSearch) {
  const btn = document.querySelector(".btn-search");
  const input = document.querySelector(".search-input");

  btn.addEventListener("click", () => {
    const city = input.value.trim();
    if (city) onSearch(city);
  });
}