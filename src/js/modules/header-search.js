"use strict";

const initHeaderSearch = function () {
  const searchToggle = document.querySelector(".header__search-toggle");
  const searchPanel = document.querySelector(".header__search-panel");
  const headerSearchInput = document.querySelector("#header-search-input");

  if (!searchToggle || !searchPanel || !headerSearchInput) return;

  const toggleSearch = function () {
    // searchPanel.hidden = true;
    const isOpen = searchPanel.hidden;
    // console.log(isOpen);
    searchPanel.hidden = !isOpen;
    searchToggle.setAttribute("aria-expanded", isOpen);

    if (isOpen) headerSearchInput.focus();
  };

  searchToggle.addEventListener("click", toggleSearch);

  const closeSearch = function () {
    searchPanel.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
  };

  document.addEventListener("keydown", function (e) {
    // console.log(e);
    // console.log(e.key);
    if (e.key === "Escape" && !searchPanel.hidden) {
      closeSearch();
      searchToggle.focus();
    }
  });

  document.addEventListener("click", function (e) {
    // console.log(searchPanel.hidden);
    if (
      !searchPanel.hidden &&
      !searchPanel.contains(e.target) &&
      !searchToggle.contains(e.target)
    ) {
      closeSearch();
    }
  });
};

export { initHeaderSearch };
