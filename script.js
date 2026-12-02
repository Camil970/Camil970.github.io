const themeButton = document.getElementById("themeToggle");
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.innerHTML = dark ? "☀ <span>Light mode</span>" : "☾ <span>Dark mode</span>";
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
themeButton.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
  updateThemeButton();
});
updateThemeButton();
document.getElementById("year").textContent = new Date().getFullYear();
