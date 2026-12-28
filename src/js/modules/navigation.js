"use strict";

const initMobileNav = function () {
  const menuToggle = document.querySelector(".header__menu-toggle");
  const navigation = document.querySelector(".header__nav");

  // Check whether the required elements exist
  if (!menuToggle || !navigation) return;

  const closeMenu = function (returnFocus = false) {
    navigation.classList.remove("header__nav--open");

    menuToggle.classList.remove("header__menu-toggle--active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    document.body.classList.remove("menu-open");

    if (returnFocus) {
      menuToggle.focus();
    }
  };

  // Toggle menu
  // Toggle menu
  menuToggle.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("header__nav--open");

    menuToggle.classList.toggle("header__menu-toggle--active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );

    document.body.classList.toggle("menu-open", isOpen);
  });

  // Close menu after clicking a navigation link
  navigation.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      closeMenu(true);
    }
  });

  // Close menu with Escape key
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "Escape" &&
      navigation.classList.contains("header__nav--open")
    ) {
      closeMenu(true);
    }
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (e) {
    if (
      navigation.classList.contains("header__nav--open") &&
      !navigation.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      closeMenu();
    }
  });
};;

export { initMobileNav };
