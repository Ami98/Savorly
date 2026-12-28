"use strict";

import { appReady } from "../app.js";
import { allRecipes } from "../data.js";
import { renderRecipes } from "../modules/recipes.js";
import { initFavouriteButtons } from "../modules/favourite.js";
import { initQuickView } from "../modules/quick-view.js";

const initSearchPage = function () {
  // Get the search query from the URL
  const params = new URLSearchParams(window.location.search);
  const query = params.get("s") || "";

  // Get selected categories from the URL
  const categoriesParam = params.get("categories") || "";
  const selectedCategories = categoriesParam.split(",").filter(Boolean);

  const searchCategories = document.querySelector("#search-categories");

  // Display selected category chips
  if (searchCategories && selectedCategories.length > 0) {
    searchCategories.innerHTML = selectedCategories
      .map(function (category) {
        return `
        <span class="search-page__category">
          ${category}
        </span>
      `;
      })
      .join(" ");
  }

  // Display the search query in the input
  const headerSearchInput = document.querySelector("#header-search-input");
  if (headerSearchInput) {
    headerSearchInput.value = query;
  }

  // Get page elements
  const resultsContainer = document.querySelector("#search-results-container");
  const resultsCount = document.querySelector("#search-results-count");
  const resultsDescription = document.querySelector(
    "#search-results-description",
  );

  if (!resultsContainer) return;

  // Filter recipes
  const filteredRecipes = allRecipes.filter(function (recipe) {
    // Check whether the recipe matches the search query
    const matchesQuery =
      recipe.name.toLowerCase().includes(query.toLowerCase()) ||
      recipe.categories.some(function (category) {
        return category.toLowerCase().includes(query.toLowerCase());
      });

    // Check whether the recipe matches at least one selected category
    const matchesCategory =
      selectedCategories.length === 0 ||
      recipe.categories.some(function (category) {
        return selectedCategories.some(function (selectedCategory) {
          return category.toLowerCase() === selectedCategory.toLowerCase();
        });
      });

    // Both conditions must be satisfied
    return matchesQuery && matchesCategory;
  });

  // Update results count
  if (resultsCount) {
    resultsCount.textContent = `${filteredRecipes.length} recipes found`;
  }

  // Update results description
  if (resultsDescription) {
    if (selectedCategories.length > 0) {
      resultsDescription.textContent = `Explore recipes in ${selectedCategories.join(", ")}.`;
    } else if (query) {
      resultsDescription.textContent = `Showing results for "${query}"`;
    } else {
      resultsDescription.textContent = "Explore all our recipes.";
    }
  }

  // Load More settings
  const INITIAL_RECIPES = 3;
  const RECIPES_PER_CLICK = 6;

  let visibleRecipes = INITIAL_RECIPES;

  // Get Load More button
  const loadMoreBtn = document.querySelector("#load-more-btn");

  // Display recipes
  const displayRecipes = function () {
    // Get only the recipes that should currently be visible
    const recipesToShow = filteredRecipes.slice(0, visibleRecipes);
    console.log("Results count element:", resultsCount);
    console.log("Recipes displayed:", recipesToShow.length);
    console.log("Total matching recipes:", filteredRecipes.length);

    // Update the visible recipes count
    if (resultsCount) {
      resultsCount.textContent = `Showing ${recipesToShow.length} of ${filteredRecipes.length} recipes`;
    }

    // Render recipes
    renderRecipes(recipesToShow, resultsContainer);

    // Initialize favourite buttons
    initFavouriteButtons(resultsContainer);
    initQuickView();

    // Hide button when all recipes are displayed
    if (loadMoreBtn) {
      loadMoreBtn.hidden = visibleRecipes >= filteredRecipes.length;
    }
  };

  // Initial display
  displayRecipes();

  // Load more recipes when button is clicked
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", function () {
      visibleRecipes += RECIPES_PER_CLICK;

      displayRecipes();
    });
  }
};

appReady.then(function () {
  initSearchPage();
});
