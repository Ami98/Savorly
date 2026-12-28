"use strict";

import { appReady } from "../app.js";
import { renderRecipes } from "../modules/recipes.js";
import { initSearch } from "../modules/search.js";
import { initFavouriteButtons } from "../modules/favourite.js";
import { renderCategories, initCategorySlider } from "../modules/categories.js";
import { initQuickView } from "../modules/quick-view.js";
import { allRecipes } from "../data.js";
// import { initLogoutButton } from "../modules/logout.js";

const initHomePage = function () {
  // 1. Display all recipes
  // renderRecipes();
  // const recentRecipes = allRecipes.slice(-3).reverse();
  const recentRecipes = allRecipes.slice(-3);

  renderRecipes(recentRecipes);

  // 2. Display dynamic categories
  renderCategories();
  // 3. Initialize category slider
  initCategorySlider();

  // 4. Initialize recipe search
  initSearch();

  // 5. Initialize favourite buttons
  const recipeContainer = document.querySelector("#recipes-container");

  initFavouriteButtons(recipeContainer);
  initQuickView();
};

// Wait until shared header and footer are ready
appReady.then(function () {
  initHomePage();
  // initLogoutButton();
});
