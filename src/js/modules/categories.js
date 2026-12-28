"use strict";

import { allRecipes } from "../data.js";

export const renderCategories = function () {
  const categoriesContainer = document.querySelector("#categories-container");

  // Stop if the category container doesn't exist on this page
  if (!categoriesContainer) return;

  // 1. Collect all category names from recipes
  const allCategories = allRecipes.flatMap(function (recipe) {
    return recipe.categories;
  });

  // 2. Remove duplicate category names
  const uniqueCategories = [...new Set(allCategories)];

  // 3. Generate category cards
  const categoryCards = uniqueCategories.map(function (category) {
    // Find the first recipe belonging to this category
    const representativeRecipe = allRecipes.find(function (recipe) {
      return recipe.categories.includes(category);
    });

    const categoryURL = `./search.html?categories=${encodeURIComponent(category)}`;

    return `
      <a href="${categoryURL}" class="category-card">
        <div class="category-card__image-wrapper">
          <img
            src="${representativeRecipe.image}"
            alt="${category} recipe"
            class="category-card__image"
            width="400"
            height="400"
            loading="lazy"
          />
        </div>
        <h3 class="category-card__title">${category}</h3>
      </a>
    `;
  });

  // 4. Display all generated category cards
  categoriesContainer.innerHTML = categoryCards.join("");
};

/* cat Slider at home page */

export const initCategorySlider = function () {
  const slider = document.querySelector("#categories-container");
  const prevButton = document.querySelector("#categories-prev");
  const nextButton = document.querySelector("#categories-next");

  // Stop if required elements don't exist
  if (!slider || !prevButton || !nextButton) return;

  // Update arrow button states
  const updateSliderButtons = function () {
    const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

    prevButton.disabled = slider.scrollLeft <= 1;
    nextButton.disabled = slider.scrollLeft >= maxScrollLeft - 1;
  };

  // Calculate how far the slider should move
  const getScrollAmount = function () {
    const cards = slider.querySelectorAll(".category-card");

    if (cards.length === 0) return 0;

    // If there is only one card, use its width
    if (cards.length === 1) {
      return cards[0].getBoundingClientRect().width;
    }

    // Calculate the actual distance between two cards
    const firstCard = cards[0];
    const secondCard = cards[1];

    return secondCard.offsetLeft - firstCard.offsetLeft;
  };

  // Move to previous category
  prevButton.addEventListener("click", function () {
    slider.scrollBy({
      left: -getScrollAmount(),
      behavior: "smooth",
    });
  });

  // Move to next category
  nextButton.addEventListener("click", function () {
    slider.scrollBy({
      left: getScrollAmount(),
      behavior: "smooth",
    });
  });

  // Update buttons when the user scrolls
  slider.addEventListener("scroll", updateSliderButtons);

  // Update buttons when the viewport changes
  window.addEventListener("resize", updateSliderButtons);

  // Set initial button states
  updateSliderButtons();
};
