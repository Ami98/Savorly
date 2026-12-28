"use strict";

const initStickyHeader = function () {
  const header = document.querySelector(".header");

  if (!header) return;

  window.addEventListener("scroll", function () {
    header.classList.toggle("header--scrolled", window.scrollY > 50);
  });
};

export { initStickyHeader };
