import { allRecipes } from "../data.js";
// console.log(allRecipes);
// const recipeContainer = document.querySelector("#recipes-container");
// export { recipeContainer };
import { isFavourite } from "../modules/favourite.js";

const renderRecipes = function (
  recipesToRender = allRecipes,
  container = document.querySelector("#recipes-container"),
  emptyStateMarkup = null,
) {
  // Check whether the container exists
  if (!container) {
    console.error("Recipe container not found!");
    return;
  }

  // Clear previously displayed recipes
  container.innerHTML = "";

  // Display message when no recipes are found
  /*  if (recipesToRender.length === 0) {
    container.innerHTML = `
      <p class="recipes-empty">
        No recipes found. Try another search ...
      </p>
    `;
    return;
  } */

  // Display message when no recipes are found
  if (recipesToRender.length === 0) {
    // Use custom empty state if provided
    if (emptyStateMarkup) {
      container.innerHTML = emptyStateMarkup;
      return;
    }

    container.innerHTML = `
    <div class="recipes-empty" role="status">

      <div class="recipes-empty__icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m16 16 4 4"></path>
          <path d="M8.5 11h5"></path>
        </svg>
      </div>

      <h3 class="recipes-empty__title">
        No recipes found
      </h3>

      <p class="recipes-empty__text">
        We couldn't find a recipe matching your search.
        Try another keyword or explore all our delicious recipes.
      </p>

      <a href="./recipes.html" class="recipes-empty__button">
        Explore All Recipes
        <span aria-hidden="true">→</span>
      </a>
     
    </div>
  `;

    return;
  }

  recipesToRender.forEach((rec) => {
    const markup = `
     <article class="recipe-card">
  <div class="recipe-card__image-wrapper">
    <a href="./recipe.html?id=${rec.id}" class="recipe-card__image-link">
      <img
        src="${rec.image}"
        alt="${rec.imageAlt}"
        class="recipe-card__image"
        width="600"
        height="450"
        loading="lazy"
        decoding="async"
      />
    </a>

    <button
      class="recipe-card__favourite ${
        isFavourite(rec.id) ? "is-favourite" : ""
      }"
      type="button"
      data-recipe-id="${rec.id}"
      aria-label="${
        isFavourite(rec.id)
          ? `Remove ${rec.name} from favourites`
          : `Add ${rec.name} to favourites`
      }"
      aria-pressed="${isFavourite(rec.id)}"
    >
      <span aria-hidden="true">
        ${isFavourite(rec.id) ? "♥" : "♡"}
      </span>
    </button>
    
  </div>

  <div class="recipe-card__content">
    <p class="recipe-card__category">${rec.categories.join(", ").toUpperCase()}</p>

    <h3 class="recipe-card__title">
    <a href="./recipe.html?id=${rec.id}">${rec.name}</a>
    </h3>

    <div class="recipe-card__meta">
      <span>⏱ ${rec.cookingTime} min</span>
      <span>${rec.difficulty}</span>
    </div>
    <button type="button" class="recipe-card__quick-view" data-quick-view-id="${rec.id}"
  aria-label="Quick view ${rec.name}">
      Quick View
      <span aria-hidden="true">↗</span>
    </button>
  </div>
</article>`;
    container.insertAdjacentHTML("beforeend", markup);
  });
};

export { renderRecipes };
