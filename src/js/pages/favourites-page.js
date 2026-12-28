"use strict";

import { appReady } from "../app.js";
import { allRecipes } from "../data.js";
import { renderRecipes } from "../modules/recipes.js";
import { initQuickView } from "../modules/quick-view.js";
import { isLoggedIn } from "../modules/auth.js";

import {
  isFavourite,
  initFavouriteButtons,
  favouriteIds,
} from "../modules/favourite.js";

// Initialize favourites page
const initFavouritesPage = function () {
  if (!isLoggedIn()) {
    window.location.href = "./login.html";
    return;
  }
  // Get HTML elements
  const favouritesContainer = document.querySelector("#favourites-container");

  const favouritesCount = document.querySelector("#favourites-count");

  if (!favouritesContainer) return;

  // Get favourite recipes (newest first)
  const favouriteRecipes = favouriteIds
    .slice()
    .reverse()
    .map(function (id) {
      return allRecipes.find(function (recipe) {
        return recipe.id === id;
      });
    })
    .filter(Boolean);

  // Display favourite count
  if (favouritesCount) {
    favouritesCount.textContent = `${String(favouriteRecipes.length).padStart(2, "0")} SAVED`;
  }

  // Render favourite recipes
  renderRecipes(favouriteRecipes, favouritesContainer);

  // Initialize favourite buttons
  initFavouriteButtons(
    favouritesContainer,
    function (recipeId, nowFavourite, button) {
      // Remove the recipe card when a favourite is removed
      if (!nowFavourite) {
        button.closest(".recipe-card").remove();
      }

      // Calculate updated favourite count
      const updatedCount = favouriteIds.length;

      // Update count
      if (favouritesCount) {
        favouritesCount.textContent = `${String(updatedCount).padStart(2, "0")} SAVED`;
      }

      // Display empty state when no favourites remain
      if (updatedCount === 0) {
        renderRecipes([], favouritesContainer);
      }
    },
  );
};

// Wait until shared layout is ready
appReady.then(function () {
  initFavouritesPage();
  initQuickView();
});
