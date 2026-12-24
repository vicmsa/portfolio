export function initializeNavigation(root) {
  const menuToggle = root.querySelector(".menu-toggle");
  const mainNavigation = root.querySelector("#main-navigation");

  if (!menuToggle || !mainNavigation) {
    throw new Error("Page header is missing its navigation or menu toggle");
  }

  const smallScreenMedia = window.matchMedia("(max-width: 640px)");
  const syncMenu = () => {
    const isSmallScreen = smallScreenMedia.matches;

    menuToggle.setAttribute("aria-expanded", String(!isSmallScreen));
    menuToggle.classList.toggle("hidden", !isSmallScreen);
  };

  syncMenu();

  smallScreenMedia.addEventListener("change", syncMenu);
  const onClick = (event) => {
    const button = event.target.closest(".menu-toggle");

    if (!button) {
      return;
    }

    const expanded = button.getAttribute("aria-expanded") !== "true";

    button.setAttribute("aria-expanded", String(expanded));
  };

  mainNavigation.addEventListener("click", onClick);

  return () => {
    smallScreenMedia.removeEventListener("change", syncMenu);
    mainNavigation.removeEventListener("click", onClick);
  };
}