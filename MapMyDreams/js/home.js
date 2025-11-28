const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const currentTheme = localStorage.getItem("theme") || "dark";

root.dataset.theme = currentTheme;
themeToggle.textContent = currentTheme === "dark" ? "🌙" : "☀️";

themeToggle.addEventListener("click", () => {
  const newTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = newTheme;
  localStorage.setItem("theme", newTheme);
  themeToggle.textContent = newTheme === "dark" ? "🌙" : "☀️";
});
