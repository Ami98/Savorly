"use strict";

import { allRecipes } from "../data.js";
import { getCurrentUser } from "./auth.js";

// Create a storage key for the current user
const getStorageKey = function () {
  const currentUser = getCurrentUser();

  if (!currentUser) return null;

  return `savorly-favourites-${currentUser.id}`;
};

// Create an empty array
let favouriteIds = [];

// Load favourites belonging to the current user
const loadFavourites = function () {
  const storageKey = getStorageKey();

  if (!storageKey) return [];

  const savedFavourites = localStorage.getItem(storageKey);

  if (!savedFavourites) return [];

  try {
    const parsedFavourites = JSON.parse(savedFavourites);

    return Array.isArray(parsedFavourites) ? parsedFavourites : [];
  } catch (error) {
    console.error("Could not load favourite recipes:", error);
    return [];
  }
};

// Load the current user's favourites
favouriteIds = loadFavourites();

// Store the toast timer
let toastTimer;

// Track containers that already have favourite click listeners
const initializedFavouriteContainers = new WeakSet();

// Show a favourite notification
const showFavouriteToast = function (message) {
  const toast = document.querySelector("#favourite-toast");

  if (!toast) return;

  // Display the message
  toast.textContent = message;

  // Make the toast visible
  toast.classList.add("is-visible");

  // Clear the previous timer, if one exists
  clearTimeout(toastTimer);

  // Hide the toast after 3 seconds
  toastTimer = setTimeout(function () {
    toast.classList.remove("is-visible");
  }, 2000);
};

// Get previously saved favourites
/* const savedFavourites = localStorage.getItem(STORAGE_KEY);

if (savedFavourites) {
  try {
    favouriteIds = JSON.parse(savedFavourites);

    // Make sure the saved data is an array
    if (!Array.isArray(favouriteIds)) {
      favouriteIds = [];
    }
  } catch (error) {
    console.error("Could not load favourite recipes:", error);
  }
} */

// STEP 2: Save favourites
const saveFavourites = function () {
  const storageKey = getStorageKey();

  if (!storageKey) return;

  localStorage.setItem(storageKey, JSON.stringify(favouriteIds));
};

// STEP 3: Add a favourite
const addFavourite = function (recipeId) {
  if (!favouriteIds.includes(recipeId)) {
    favouriteIds.push(recipeId);

    saveFavourites();
  }
};

// STEP 4: Remove a favourite
const removeFavourite = function (recipeId) {
  favouriteIds = favouriteIds.filter(function (id) {
    return id !== recipeId;
  });

  saveFavourites();
};

// Check whether a recipe is already a favourite
const isFavourite = function (recipeId) {
  return favouriteIds.includes(recipeId);
};

// header favourite count
const updateFavouriteCount = function () {
  const countElement = document.querySelector("#header-favourites-count");

  if (!countElement) return;

  countElement.textContent = favouriteIds.length;
  // Update the dropdown preview too
  updateFavouritePreview();
};

// Update header favourite preview
const updateFavouritePreview = function () {
  const previewContainer = document.querySelector("#header-favourites-list");

  const previewCount = document.querySelector("#favourites-preview-count");

  if (!previewContainer || !previewCount) return;

  // Get the latest three favourite recipes
  const latestFavourites = favouriteIds.slice(-3).reverse();

  // Update saved count
  previewCount.textContent = `${favouriteIds.length} saved`;

  // Show empty state
  if (latestFavourites.length === 0) {
    previewContainer.innerHTML = `
      <p class="header__favourites-empty">
        Your recipe box is waiting!
      </p>
    `;

    return;
  }

  // Find recipe details and display them
  const favouriteRecipes = latestFavourites
    .map(function (id) {
      return allRecipes.find(function (recipe) {
        return recipe.id === id;
      });
    })
    .filter(Boolean);

  previewContainer.innerHTML = favouriteRecipes
    .map(function (recipe) {
      return `
        <div class="header__favourite-item">
          <img
            src="${recipe.image}"
            alt="${recipe.imageAlt}"
            width="60"
            height="60"
          >

          <div class="header__favourite-info">
            <h4>${recipe.name}</h4>
            <span>${recipe.categories.join(",")}</span>
          </div>
        </div>
      `;
    })
    .join("");
};

// Initialize favourite buttons inside a recipe container
const initFavouriteButtons = function (container, onChange) {
  if (!container) return;

  // Prevent attaching duplicate click listeners
  if (initializedFavouriteContainers.has(container)) return;

  // Remember this container
  initializedFavouriteContainers.add(container);

  container.addEventListener("click", function (e) {
    const favouriteButton = e.target.closest(".recipe-card__favourite");

    if (!favouriteButton) return;

    const recipeId = Number(favouriteButton.dataset.recipeId);
    // Require login before saving a favourite
    if (!getCurrentUser()) {
      window.location.href = "./login.html";
      return;
    }

    const currentlyFavourite = isFavourite(recipeId);

    // Toggle favourite status
    if (currentlyFavourite) {
      removeFavourite(recipeId);
    } else {
      addFavourite(recipeId);
    }
    updateFavouriteCount();

    const nowFavourite = !currentlyFavourite;

    // Update the heart button
    favouriteButton.setAttribute("aria-pressed", nowFavourite);

    favouriteButton.classList.toggle("is-favourite", nowFavourite);

    favouriteButton.querySelector("span").textContent = nowFavourite
      ? "♥"
      : "♡";

    // Update the accessible label
    const recipeName = favouriteButton
      .closest(".recipe-card")
      .querySelector(".recipe-card__title")
      .textContent.trim();

    // Show notification
    showFavouriteToast(
      nowFavourite
        ? `${recipeName} added to favourites!`
        : `${recipeName} removed from favourites.`,
    );

    favouriteButton.setAttribute(
      "aria-label",
      nowFavourite
        ? `Remove ${recipeName} from favourites`
        : `Add ${recipeName} to favourites`,
    );

    // Notify the page that the favourite status changed
    if (onChange) {
      onChange(recipeId, nowFavourite, favouriteButton);
    }
  });
};

// Initialize favourite button on single recipe page
const initSingleRecipeFavourite = function (button, recipeId, recipeName) {
  if (!getCurrentUser()) {
    window.location.href = "./login.html";
    return;
  }
  if (!button) return;

  // Check whether this recipe is already saved
  const updateButton = function () {
    const favourite = isFavourite(recipeId);

    button.classList.toggle("is-favourite", favourite);

    button.setAttribute("aria-pressed", favourite);

    button.setAttribute(
      "aria-label",
      favourite
        ? `Remove ${recipeName} from favourites`
        : `Add ${recipeName} to favourites`,
    );

    button.querySelector("span").textContent = favourite ? "♥" : "♡";
  };

  // Set the correct initial button state
  updateButton();

  // Handle button clicks
  button.addEventListener("click", function () {
    const currentlyFavourite = isFavourite(recipeId);

    if (currentlyFavourite) {
      removeFavourite(recipeId);
    } else {
      addFavourite(recipeId);
    }

    // Update header favourite count and preview
    updateFavouriteCount();

    // Update the button appearance
    updateButton();

    // Show notification
    showFavouriteToast(
      currentlyFavourite
        ? `${recipeName} removed from favourites.`
        : `${recipeName} added to favourites!`,
    );
  });
};

// Step 5: Export the functions.
export {
  addFavourite,
  removeFavourite,
  isFavourite,
  initFavouriteButtons,
  initSingleRecipeFavourite,
  updateFavouriteCount,
  updateFavouritePreview,
  favouriteIds,
  showFavouriteToast,
};
