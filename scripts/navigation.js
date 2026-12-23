document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNavigation = document.getElementById("main-navigation");

  if (!menuToggle || !mainNavigation) {
    return;
  }

  const smallScreenMedia = window.matchMedia("(max-width: 640px)");
  const syncMenu = () => {
    const isSmallScreen = smallScreenMedia.matches;

    menuToggle.setAttribute("aria-expanded", String(!isSmallScreen));
    menuToggle.classList.toggle("hidden", !isSmallScreen);
  };

  syncMenu();

  smallScreenMedia.addEventListener("change", syncMenu);
  mainNavigation.addEventListener("click", (event) => {
    const button = event.target.closest(".menu-toggle");

    if (!button) {
      return;
    }

    const expanded = button.getAttribute("aria-expanded") !== "true";

    button.setAttribute("aria-expanded", String(expanded));
  });
});