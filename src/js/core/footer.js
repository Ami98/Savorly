"use strict";

const initBackToTop = function () {
  const backToTop = document.querySelector(".back-to-top");

  if (!backToTop) return;

  // Update button visibility
  const updateVisibility = function () {
    backToTop.hidden = window.scrollY <= 400;
  };

  // Set initial visibility
  updateVisibility();

  // Update visibility while scrolling
  window.addEventListener("scroll", updateVisibility, { passive: true });

  // Scroll to top when clicked
  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
};

export { initBackToTop };
