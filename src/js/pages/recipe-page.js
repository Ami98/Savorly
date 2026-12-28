"use strict";

import { appReady } from "../app.js";
import { allRecipes } from "../data.js";
import {
  initSingleRecipeFavourite,
  showFavouriteToast,
} from "../modules/favourite.js";
import {
  getRelatedRecipes,
  renderRelatedRecipes,
} from "../modules/related-recipes.js";

const initRecipePage = function () {
  // 1. Read the recipe ID from the URL
  const params = new URLSearchParams(window.location.search);
  // console.log(window.location.search);

  // 2. Convert the recipe ID into a number
  const recipeId = Number(params.get("id"));

  // 3. Find the matching recipe
  const recipe = allRecipes.find(function (item) {
    return item.id === recipeId;
  });

  // 4. Check the result
  // console.log("Recipe ID:", recipeId);
  // console.log("Selected recipe:", recipe);
  /*console.log("Selected recipe Name:", recipe.name);
  console.log(`Selected recipe categories: ${recipe.categories}`); */

  // 4. Get recipe detail container
  const recipeDetail = document.querySelector("#recipe-detail");

  if (!recipeDetail) return;

  // 5. Check whether recipe exists
  if (!recipe) {
    recipeDetail.innerHTML = `
    <section class="recipe-not-found">
      <div class="recipe-not-found__content">
        <span class="recipe-not-found__icon">🍽️</span>
        <span class="recipe-not-found__label">
          OOPS! SOMETHING IS MISSING
        </span>
        <h2>Recipe Not Found</h2>
        <p>
          We couldn't find the recipe you're looking for.
          It may have been removed or the link might be incorrect.
        </p>
        <a href="./index.html" class="recipe-not-found__btn">
          <span>←</span> Back to Home
        </a>
      </div>
    </section>
  `;

    return;
  }

  const relatedRecipes = getRelatedRecipes(recipe);

  // recipeDetail.innerHTML = `...`;

  /* Servings number increment Decrement */
  const initServingsSelector = function (recipe) {
    const formatAmount = function (amount) {
      return Number(amount.toFixed(2));
    };
    // console.log(recipe);
    const decreaseButton = document.querySelector("#servings-decrease");
    const increaseButton = document.querySelector("#servings-increase");
    const servingsCount = document.querySelector("#servings-count");

    if (!decreaseButton || !increaseButton || !servingsCount) return;

    const originalServings = recipe.servings;
    let selectedServings = originalServings;

    const updateIngredientAmounts = function () {
      const ingredientAmounts = document.querySelectorAll(".ingredient-amount");

      ingredientAmounts.forEach(function (element, index) {
        const ingredient = recipe.ingredients[index];

        if (ingredient.amount === null) {
          element.textContent = ingredient.unit;
          return;
        }

        const adjustedAmount = formatAmount(
          ingredient.amount * (selectedServings / originalServings),
        );

        element.textContent = `${adjustedAmount} ${ingredient.unit}`;
      });
    };

    decreaseButton.addEventListener("click", function () {
      if (selectedServings <= 1) return;

      selectedServings--;
      servingsCount.textContent = selectedServings;
      updateIngredientAmounts();
    });

    increaseButton.addEventListener("click", function () {
      selectedServings++;
      servingsCount.textContent = selectedServings;
      updateIngredientAmounts();
    });
  };

  // 6. Display recipe information
  recipeDetail.innerHTML = `
    <div class="container">
      <div class="recipe-detail__content">
          <div class="recipe-print-header">
            <p class="recipe-print-header__brand">SAVORLY</p>

            <h2 class="recipe-print-header__title">
              ${recipe.name}
            </h2>

            <p class="recipe-print-header__category">
              ${recipe.categories.join(" / ")}
            </p>

            <div class="recipe-print-header__divider"></div>
    </div>
        <div class="recipe-detail__image">
          <img
            src="${recipe.image}"
            alt="${recipe.imageAlt}"
          />
        </div>

        <div class="recipe-detail__info">

          <p class="recipe-detail__category">
            ${recipe.categories.join(" / ")}
          </p>

          <h1 class="recipe-detail__title">
            ${recipe.name}
          </h1>

          <p class="recipe-detail__description">
            ${recipe.description}
          </p>

          <div class="recipe-detail__actions">
              <button type="button" class="recipe-detail__favourite" id="recipe-favourite" aria-label="Add ${recipe.name} to favourites" aria-pressed="false">
                <span aria-hidden="true">♡</span>
                <span> Add to Favourites</span>
              </button>

              <button
                type="button"
                class="recipe-detail__print"
                id="print-recipe"
              >
                <span aria-hidden="true">🖨</span>
                Print Recipe
              </button>

              <button
                type="button"
                class="recipe-detail__share"
                id="share-recipe"
              >
                <span aria-hidden="true">↗</span>
                Share Recipe
              </button>
          </div>

          <div class="recipe-detail__meta">

            <div class="recipe-detail__meta-item">
              <span>Prep Time</span>
              <strong>${recipe.prepTime} min</strong>
            </div>

            <div class="recipe-detail__meta-item">
              <span>Cooking Time</span>
              <strong>${recipe.cookingTime} min</strong>
            </div>

            <div class="recipe-detail__servings-control">
              <span>Servings</span>

              <div class="servings-selector">
                <button type="button" id="servings-decrease" aria-label="Decrease servings">
                   −
                </button>
                <strong id="servings-count">${recipe.servings}</strong>
                <button type="button" id="servings-increase" aria-label="Increase servings"> 
                    +
                </button>
              </div>
            </div>

            <div class="recipe-detail__meta-item">
              <span>Difficulty</span>
              <strong>${recipe.difficulty}</strong>
            </div>

          </div>

        </div>
      </div>

        <div class="recipe-detail__sections">

          <section class="recipe-detail__ingredients">
            <h2>Ingredients</h2>
            <div class="ingredient-progress">
              <div class="ingredient-progress__info">
                <span>Ingredients prepared</span>
                <span id="ingredient-progress-count">0 / 0</span>
              </div>

              <div class="ingredient-progress__track">
                <div
                  class="ingredient-progress__bar"
                  id="ingredient-progress-bar"
                ></div>
              </div>
            </div>
            <ul>
              ${recipe.ingredients
                .map(function (ingredient) {
                  return `
                 <li>
                    <label class="ingredient-item">
                      <input type="checkbox" />
                      <span class="ingredient-item__name">
                        ${ingredient.name}
                      </span>
                      <strong class="ingredient-amount">
                      ${
                        ingredient.amount !== null
                          ? `${ingredient.amount} ${ingredient.unit}`
                          : ingredient.unit
                      }
                    </strong>
                    </label>
                  </li>
                `;
                })
                .join("")}
            </ul>
          </section>

          
          <section class="recipe-detail__instructions">
            <h2>Cooking Instructions</h2>

            <!-- Cooking Progress -->
            <div class="recipe-detail__steps-progress">
              <div class="steps-progress__info">
                <span>Cooking Progress</span>
                <strong id="steps-progress-count">
                  0 / ${recipe.instructions.length}
                </strong>
              </div>

              <div class="steps-progress__track">
                <div
                  class="steps-progress__bar"
                  id="steps-progress-bar"
                ></div>
              </div>
            </div>

            <!-- Cooking Steps -->
            <ol>
              ${recipe.instructions
                .map(function (instruction, index) {
                  return `
                    <li class="cooking-step">
                      <label class="cooking-step__label">
                        <input type="checkbox" class="cooking-step__checkbox" />

                        <div class="cooking-step__content">
                         <div class="cooking-step__heading">
                            <span class="recipe-detail__step">
                              Step ${index + 1}
                            </span>

                            <span class="cooking-step__completed">
                              Completed
                            </span>
                          </div>
                          <p>${instruction}</p>
                        </div>
                      </label>
                    </li>
                  `;
                })
                .join("")}
            </ol>
          </section>

        </div>
      
        <!-- RELATED RECIPES  -->
      
        <section class="related-recipes">
          <div class="related-recipes__header">
            <span class="related-recipes__eyebrow">
              MORE TO EXPLORE
            </span>

            <h2>You Might Also Like</h2>

            <p>Discover more delicious recipes in the same category.</p>
          </div>

          <div class="related-recipes__slider">
        ${renderRelatedRecipes(relatedRecipes, recipe)}
          </div>
        </section>

    </div>
  `;
  initServingsSelector(recipe);

  // Initialize single recipe favourite button
  const favouriteButton = document.querySelector("#recipe-favourite");
  initSingleRecipeFavourite(favouriteButton, recipeId, recipe.name);

  // Initialize Print Recipe button
  const printButton = document.querySelector("#print-recipe");

  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

  // Initialize Share Recipe button using Browser's Web Share API
  const shareButton = document.querySelector("#share-recipe");

  if (shareButton) {
    shareButton.addEventListener("click", async function () {
      const recipeURL = window.location.href;

      const shareData = {
        title: `${recipe.name} | Savorly`,
        text: `Check out this delicious ${recipe.name} recipe on Savorly!`,
        url: recipeURL,
      };

      try {
        // Use the native sharing menu if supported
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          // Otherwise, copy the recipe link
          await navigator.clipboard.writeText(recipeURL);

          showFavouriteToast("Recipe link copied to clipboard!");
        }
      } catch (error) {
        // Ignore cancellation of the native share menu
        if (error.name === "AbortError") return;

        console.error("Unable to share recipe:", error);
        showFavouriteToast("Unable to share this recipe. Please try again.");
      }
    });
  }

  return recipeId;
};

// Wait until shared layout is ready
appReady.then(function () {
  const recipeId = initRecipePage();

  if (!recipeId) return;

  initIngredientProgress(recipeId);
  initCookingProgress(recipeId);
});

/* checkbox progress bar */
const initIngredientProgress = function (recipeId) {
  const checkboxes = document.querySelectorAll(
    ".ingredient-item input[type='checkbox']",
  );

  const progressCount = document.querySelector("#ingredient-progress-count");

  const progressBar = document.querySelector("#ingredient-progress-bar");
  const storageKey = `savorly-ingredients-${recipeId}`;
  // console.log(storageKey);
  const updateProgress = function () {
    const totalIngredients = checkboxes.length;

    const checkedIngredients = document.querySelectorAll(
      ".ingredient-item input[type='checkbox']:checked",
    ).length;

    const percentage = totalIngredients
      ? (checkedIngredients / totalIngredients) * 100
      : 0;

    progressCount.textContent = `${checkedIngredients} / ${totalIngredients}`;

    progressBar.style.width = `${percentage}%`;
  };

  // 1. Get previously saved ingredient progress
  const savedIngredients = JSON.parse(localStorage.getItem(storageKey));

  // 2. Restore checkbox states
  if (savedIngredients) {
    checkboxes.forEach(function (checkbox, index) {
      checkbox.checked = savedIngredients[index] ?? false;
    });
  }

  // 3. Listen for checkbox changes
  checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
      updateProgress();

      const checkedIngredients = Array.from(checkboxes).map(
        function (checkbox) {
          return checkbox.checked;
        },
      );

      localStorage.setItem(storageKey, JSON.stringify(checkedIngredients));
    });
  });

  // 4. Update progress after restoring saved states
  updateProgress();
};

/* Cooking steps progress bar */
const initCookingProgress = function (recipeId) {
  const checkboxes = document.querySelectorAll(".cooking-step__checkbox");

  const progressCount = document.querySelector("#steps-progress-count");

  const progressBar = document.querySelector("#steps-progress-bar");

  const storageKey = `savorly-cooking-${recipeId}`;
  // console.log(storageKey);
  if (!progressCount || !progressBar) return;

  const updateProgress = function () {
    const totalSteps = checkboxes.length;

    const completedSteps = document.querySelectorAll(
      ".cooking-step__checkbox:checked",
    ).length;

    const percentage = totalSteps ? (completedSteps / totalSteps) * 100 : 0;

    progressCount.textContent = `${completedSteps} / ${totalSteps}`;

    progressBar.style.width = `${percentage}%`;
  };

  // Restore previously saved cooking progress
  const savedSteps = JSON.parse(localStorage.getItem(storageKey));

  if (savedSteps) {
    checkboxes.forEach(function (checkbox, index) {
      checkbox.checked = savedSteps[index] ?? false;
    });
  }

  // Save cooking progress whenever a checkbox changes
  checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
      updateProgress();

      const completedSteps = Array.from(checkboxes).map(function (checkbox) {
        return checkbox.checked;
      });

      localStorage.setItem(storageKey, JSON.stringify(completedSteps));
    });
  });

  // Update progress after restoring saved states
  updateProgress();
};
