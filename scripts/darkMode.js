let darkMode = localStorage.getItem("darkMode");
const themeSwitch = document.getElementById("theme-switch");

const enableDarkMode = () => {
  document.body.classList.add("darkMode");
  localStorage.setItem("darkMode", "dark");
};

const disableDarkMode = () => {
  document.body.classList.remove("darkMode");
  localStorage.setItem("darkMode", "light");
};

if (darkMode === "dark") enableDarkMode();

themeSwitch.addEventListener("click", () => {
    darkMode = localStorage.getItem("darkMode");
  darkMode !== "dark" ? enableDarkMode() : disableDarkMode();
});
