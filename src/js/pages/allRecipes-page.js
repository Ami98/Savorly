"use strict";

import { appReady } from "../app.js";
import { renderRecipes } from "../modules/recipes.js";
import { allRecipes } from "../data.js";
import { initFavouriteButtons } from "../modules/favourite.js";
import { initQuickView } from "../modules/quick-view.js";

const initRecipesPage = function () {
  // 1. Find the recipe container
  const recipeContainer = document.querySelector("#all-recipes-container");

  recipeContainer.classList.add("featured-recipes__grid");
  const resultsCount = document.querySelector("#recipes-results-count");

  // Category filter container
  const categoryCheckboxes = document.querySelector("#category-checkboxes");
  const categoryFilterToggle = document.querySelector(
    "#category-filter-toggle",
  );

  const categoryFilterOptions = document.querySelector(
    "#category-filter-options",
  );
  //category checkbox
  categoryFilterToggle.addEventListener("click", function () {
    const isExpanded =
      categoryFilterToggle.getAttribute("aria-expanded") === "true";

    categoryFilterToggle.setAttribute("aria-expanded", !isExpanded);

    categoryFilterOptions.hidden = isExpanded;
  });

  // Get all unique categories from recipes
  const categories = [
    ...new Set(
      allRecipes.flatMap(function (recipe) {
        return recipe.categories;
      }),
    ),
  ];

  // Generate category checkboxes
  categoryCheckboxes.innerHTML = categories
    .map(function (category, index) {
      return `
      <label class="category-option" for="category-${index}">
        <input
          type="checkbox"
          id="category-${index}"
          class="category-filter-checkbox"
          value="${category}"
        />

        <span>${category}</span>
      </label>
    `;
    })
    .join("");

  // Initialize favourite button event delegation
  initFavouriteButtons(recipeContainer);
  initQuickView();

  // 2. Find the Load More button
  const loadMoreButton = document.querySelector("#load-more-recipes");

  // 3. Find search form and input
  const searchForm = document.querySelector("#all-recipes-search-form");
  const searchInput = document.querySelector("#all-recipes-search");
  const sortSelect = document.querySelector("#sort-recipes");
  const clearCategoryFilters = document.querySelector(
    "#clear-category-filters",
  );
  // 4. Set initial values
  let visibleRecipes = 6;
  let currentRecipes = allRecipes;
  let selectedSort = "default";

  // Store selected categories
  let selectedCategories = [];

  const allRecipesEmptyState = `
  <div class="recipe-empty-state">

    <div class="recipe-empty-state__icon" aria-hidden="true">
      <span>⌕</span>
    </div>

    <h2>No matching recipes</h2>

    <p>
      We couldn't find recipes matching your current search
      or category selection. Try changing your keyword or
      selecting different categories.
    </p>

    <button
      type="button"
      class="recipe-empty-state__button"
      id="browse-all-recipes"
    >
      Browse All Recipes
    </button>

  </div>
`;

  recipeContainer.addEventListener("click", function (event) {
    if (!event.target.closest("#browse-all-recipes")) {
      return;
    }

    // Clear search input
    searchInput.value = "";

    // Clear selected categories
    selectedCategories = [];

    // Uncheck all category checkboxes
    categoryCheckboxes
      .querySelectorAll(".category-filter-checkbox")
      .forEach(function (checkbox) {
        checkbox.checked = false;
      });

    // Refresh recipe list
    filterRecipes();
  });
  // Clear selected category filters
  clearCategoryFilters.addEventListener("click", function () {
    // Clear selected categories
    selectedCategories = [];

    // Uncheck all checkboxes
    categoryCheckboxes
      .querySelectorAll(".category-filter-checkbox")
      .forEach(function (checkbox) {
        checkbox.checked = false;
      });

    // Refresh recipes
    filterRecipes();
  });
  // 5. Display recipes
  const displayRecipes = function () {
    const recipesToDisplay = currentRecipes.slice(0, visibleRecipes);

    if (currentRecipes.length === 0) {
      resultsCount.textContent = "No recipes found";
    } else if (currentRecipes.length === 1) {
      resultsCount.textContent = "1 recipe found";
    } else {
      resultsCount.textContent = `${currentRecipes.length} recipes found`;
    }

    renderRecipes(recipesToDisplay, recipeContainer, allRecipesEmptyState);

    // Hide Load More when all matching recipes are displayed
    if (visibleRecipes >= currentRecipes.length) {
      loadMoreButton.hidden = true;
    } else {
      loadMoreButton.hidden = false;
    }
  };

  // 6. Display initial recipes
  displayRecipes();

  // 7. Handle search form submission
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });
  searchInput.addEventListener("input", function () {
    filterRecipes();
  });
  // Handle recipe sorting
  sortSelect.addEventListener("change", function () {
    selectedSort = sortSelect.value;

    filterRecipes();
  });

  //cat and search and all filter both
  const filterRecipes = function () {
    const searchTerm = searchInput.value.trim().toLowerCase();

    // First: Filter recipes based on search and categories
    currentRecipes = allRecipes.filter(function (recipe) {
      const matchesSearch =
        recipe.name.toLowerCase().includes(searchTerm) ||
        recipe.categories.some(function (category) {
          return category.toLowerCase().includes(searchTerm);
        });

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.some(function (selectedCategory) {
          return recipe.categories.includes(selectedCategory);
        });

      return matchesSearch && matchesCategory;
    });

    // Second: Sort the filtered recipes
    switch (selectedSort) {
      case "name-asc":
        currentRecipes.sort(function (a, b) {
          return a.name.localeCompare(b.name);
        });
        break;

      case "name-desc":
        currentRecipes.sort(function (a, b) {
          return b.name.localeCompare(a.name);
        });
        break;

      case "time-asc":
        currentRecipes.sort(function (a, b) {
          return a.cookingTime - b.cookingTime;
        });
        break;

      case "time-desc":
        currentRecipes.sort(function (a, b) {
          return b.cookingTime - a.cookingTime;
        });
        break;
    }

    // Reset Load More pagination
    visibleRecipes = 6;

    displayRecipes();
  };

  //checkbox change event
  categoryCheckboxes.addEventListener("change", function (event) {
    if (!event.target.matches(".category-filter-checkbox")) {
      return;
    }

    selectedCategories = Array.from(
      categoryCheckboxes.querySelectorAll(".category-filter-checkbox:checked"),
    ).map(function (checkbox) {
      return checkbox.value;
    });

    filterRecipes();
  });

  // 8. Handle Load More button
  loadMoreButton.addEventListener("click", function () {
    visibleRecipes += 6;

    displayRecipes();
  });
};

// Wait until shared header and footer are loaded
appReady.then(function () {
  initRecipesPage();
});
