// console.log("Quick View initialized");
("use strict");

import { allRecipes } from "../data.js";

const initQuickView = function () {
  // Find modal elements
  const modal = document.querySelector("#quick-view-modal");
  const modalContent = document.querySelector("#quick-view-content");
  const modalDialog = modal.querySelector(".quick-view-modal__content");

  // Store the currently focused element
  let previousFocus = null;

  // Open Quick View Modal
  const openModal = function (recipe) {
    previousFocus = document.activeElement;

    // Display recipe information
    modalContent.innerHTML = `
      <div class="quick-view">
        <div class="quick-view__image">
          <img
            src="${recipe.image}"
            alt="${recipe.imageAlt}"
          />
        </div>

        <div class="quick-view__details">

          <p class="quick-view__category">
            ${recipe.categories.join(", ").toUpperCase()}
          </p>

          <h2 id="quick-view-title">
            ${recipe.name}
          </h2>

          <p class="quick-view__description">
            ${recipe.description}
          </p>

          <div class="quick-view__meta">
            <span>⏱ ${recipe.cookingTime} min</span>
            <span>${recipe.difficulty}</span>
            <span>${recipe.servings} servings</span>
          </div>

          <div class="quick-view__ingredients">
            <h3>Ingredients</h3>

            <ul>
              ${recipe.ingredients
                .map(function (ingredient) {
                  return `
                    <li>
                      ${ingredient.amount ?? ""} 
                      ${ingredient.unit === "To taste" ? "" : ingredient.unit}
                      ${ingredient.name}
                      ${ingredient.unit === "To taste" ? "(To taste)" : ""}
                    </li>
                  `;
                })
                .join("")}
            </ul>
          </div>

          <a
            href="./recipe.html?id=${recipe.id}"
            class="quick-view__button"
          >
            View Full Recipe
            <span aria-hidden="true">→</span>
          </a>

        </div>
      </div>
    `;

    // Show modal
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");

    // Prevent background scrolling
    document.body.style.overflow = "hidden";

    // Move keyboard focus into modal
    modalDialog.focus();
  };

  // Close Quick View Modal
  const closeModal = function () {
    if (modal.hidden) return;

    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");

    // Restore background scrolling
    document.body.style.overflow = "";

    // Return focus to previously focused element
    if (previousFocus) {
      previousFocus.focus();
    }
  };

  // Event delegation for Quick View buttons
  document.addEventListener("click", function (event) {
    const quickViewButton = event.target.closest("[data-quick-view-id]");

    if (!quickViewButton) return;

  console.log("Quick View button clicked");
    const recipeId = quickViewButton.dataset.quickViewId;

    console.log("Recipe ID:", recipeId);

    const selectedRecipe = allRecipes.find(function (recipe) {
      return String(recipe.id) === recipeId;
    });

    console.log("Selected Recipe:", selectedRecipe);

    if (!selectedRecipe) return;

    openModal(selectedRecipe);

    console.log("Modal hidden:", modal.hidden);
  });

  // Close modal using close button or overlay
  modal.addEventListener("click", function (event) {
    if (event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  // Close modal using Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });
};

export { initQuickView };
