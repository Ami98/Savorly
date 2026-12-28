/* home page recipe search functionality */

import { allRecipes } from "../data.js";
import { renderRecipes } from "../modules/recipes.js";
// import { initFavouriteButtons } from "./favourite.js";

// console.log(recipeContainer);

const initSearch = function () {
  const searchInput = document.querySelector("#recipe-search");

  // Check whether the search input exists
  if (!searchInput) {
    console.error("Search input not found!");
    //   recipeContainer.style.display = "none";
    return;
  }

  searchInput.addEventListener("input", function () {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredRecipes = allRecipes.filter((rec) => {
      // console.log(rec);
      return (
        rec.name.toLowerCase().includes(searchTerm) ||
        rec.categories.some(function (category) {
          return category.toLowerCase().includes(searchTerm);
        })
      );
    });
    // recipeContainer.style.display = "grid";
    // console.log(filteredRecipes);
    renderRecipes(filteredRecipes);
    // initFavouriteButtons(resultsContainer);
  });
};

export { initSearch };
